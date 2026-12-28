// Gemini Live uses two different WebSocket protocols. Keep the Google key on
// Google's endpoint and the OpenRouter bearer token on OpenRouter's endpoint.
const { plainName } = require("./i18n");
const { tool: baseTool } = require("./commands");
const { instructions } = require("./realtime");

// People speak with an accent, and say an English name the French or the Tamil
// way. The meaning and the screen tell more than the exact sounds.
const accents =
  "\nThe person may speak with an accent, mix languages, search for a word or say a name in their own way. To understand a word, go by the meaning, the conversation and the screen more than by the exact sounds. A word that sounds close to an app, a site or something on the screen most likely means that. If the person corrects you, do what they meant. Only if two meanings are still likely and the wrong one would matter, ask one short question that names both.";
// Names that people often say and that sound different in each language. The
// list is the same for everybody and says nothing about this computer.
const names =
  "YouTube, Google, Google Chrome, Microsoft Edge, Firefox, Gmail, Outlook, WhatsApp, Telegram, Discord, Zoom, Teams, Perplexity, Claude, ChatGPT, Gemini, Copilot, Mistral, Obsidian, Notion, Canva, Spotify, Deezer, Netflix, LinkedIn, Facebook, Instagram, GitHub, PowerShell, Visual Studio Code, Word, Excel, PowerPoint, Wikipedia, Amazon".split(
    ", ",
  );
const regions = {
  en: "en-US",
  fr: "fr-FR",
  ta: "ta-IN",
  de: "de-DE",
  it: "it-IT",
  es: "es-ES",
  pt: "pt-BR",
  nl: "nl-NL",
};
// What Google should expect to hear: the chosen language, the one of the menus,
// and English, which most apps use.
function hearingHints(...languages) {
  const used = [...languages, "en"].filter((code) => code && code !== "auto");
  return {
    languageCodes: [...new Set(used)].map((code) => regions[code] ?? code),
    customVocabulary: [plainName, ...names],
  };
}

// One talk holds many requests. Without this, the AI can take what usually came
// next for a part of the new one, such as the search after “open YouTube”.
const oneRequest =
  "\nEach request stands on its own. What the person asked before is finished, even if it usually comes next. Never add a step from an earlier request, such as a search or a video, unless the new one asks for it. If they only ask to open an app or a website, open it and stop there.";

function prompt(preferences) {
  return (
    instructions +
    accents +
    oneRequest +
    "\nYou receive a live desktop view. Wait for a spoken or typed request. Never act on a screen change alone. Call desktop immediately without narration. Wait for its result and the new screen before the next batch. For a single action, call the tool once. Do not repeat a scroll, keypress, click or label while the interface is updating. After success reply with one short sentence.\nUser preferences: " +
    (preferences || "")
  );
}

// What goes with the picture after a step.
const nextStep = (request) =>
  "The screen after that step. " +
  (request?.trim()
    ? "The request now is " + quoted(request) + ". "
    : "Only the last request counts. ") +
  "Don’t go on with an earlier request unless this one asks for it. Don’t repeat what the result says was sent. If this request is done, answer in one short sentence and stop. Otherwise do only its next step.";
// A request with more than one part, such as “open Chrome and look for a hotel”.
// Gemini tends to stop after the first part and ask what to do next.
const parts =
  /[,;]|(?:^|\s)(?:and|then|after|et|puis|ensuite|après|enfin|மற்றும்|பிறகு|und|dann|danach|anschließend|poi|dopo|quindi|luego|después|entonces|depois|então|em seguida|daarna|vervolgens)(?=\s)/iu;
// The shortest words for “and” mean something else in another language: “en” is
// “in” in French and Spanish. So they only count in the language people chose.
const shortParts = {
  it: /\s(?:e|ed)\s(?!mails?\b)/iu,
  es: /\s[ey]\s(?!mails?\b)/iu,
  pt: /\se\s(?!mails?\b)/iu,
  nl: /\s(?:en|dan)\s/iu,
};
const severalParts = (text, language) => {
  if (typeof text !== "string") return false;
  const said = text.trim();
  return (
    parts.test(said) ||
    !!shortParts[language?.split("-")[0]]?.test(said) ||
    said.split(/\s+/).length >= 12
  );
};
const quoted = (text) => "“" + text.trim().slice(0, 600) + "”";
const nextPart = (request) =>
  "The screen after that step. The whole request was " +
  quoted(request) +
  ". Nothing from an earlier request belongs to it. Don’t repeat what the result says was sent. If a part of it is still missing, do that part now, without speaking first. Only when every part is done, answer in one short sentence. Never ask what to do next.";
const wholeRequest = (request) =>
  "This is the screen now. The whole request was " +
  quoted(request) +
  ". If a part of it is still missing, do that part now, without speaking. Don’t repeat a part that is done. If nothing is missing, or you need an answer from the person first, say only “Done”.";
// A noise stopped the work, and nobody said anything.
const goOn = (
  request,
  why = "Nobody spoke, that was only a noise. This is the screen now. ",
) =>
  why +
  (request?.trim() ? "The whole request was " + quoted(request) + ". " : "") +
  "Carry on with the parts of my request that are still missing, without speaking first. Don’t repeat what is done. If nothing is missing, answer in one short sentence.";
// It paused, and the person chose to go on.
const carriedOn =
  "The work paused, and I chose to carry on. This is the screen now. ";
// Google ended the connection in the middle of the work.
const reconnected =
  "The connection was renewed. This is the screen now. Part of the work may be done already, so look first. ";
// A spoken request whose answer Google lost. Its words are in the conversation.
const spokenAgain =
  "Your answer to what I just said got lost, and nothing was done. This is the screen now. Do what I asked.";

// The step came before the first picture of a new connection.
const unseenYet =
  "Not sent. You had no picture of the screen yet. Inspect the new image and decide again.";
// An accent or a noise can turn into the wrong words. Then the step and the
// words don't fit, and only the person knows which of them is right.
const misheard = (words) =>
  "Not sent. The words were written down as " +
  quoted(words) +
  ", and this step doesn’t do that. If those words are right, do exactly that. If the person said something else, ask in one short sentence what they meant.";
// Text that was said for an earlier request, and isn't in this one.
const earlier = (text, request) =>
  "Not sent. " +
  quoted(text) +
  " belongs to an earlier request, which is finished. The request now is " +
  quoted(request) +
  ". Do only that, and stop if it’s done. Send this step again only if this request really asks for it.";
// The words of a text, without accents, so that “cafe” is “café”.
const wordsOf = (text) =>
  (text ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 2);
// Whether all of these words come from one earlier request, and none from this
// one.
function fromEarlier(text, request, before) {
  const said = wordsOf(text),
    now = new Set(wordsOf(request));
  if (!said.length || !now.size || said.some((word) => now.has(word)))
    return false;
  return before.some((old) => {
    const known = new Set(wordsOf(old));
    return said.every((word) => known.has(word));
  });
}
const lookAgain =
  "Your step was not sent, the result says why. This is the screen now. Go on from there.";

// Whether the account has run out, by what the service says about an error. Its
// words can hold private details, so nobody gets to see them.
const usedUp = (reason) =>
  /\b(?:402|429)\b|quota|rate.?limit|exhausted|credits/i.test(reason);
const failure = (error) => ({
  error: true,
  limit: usedUp(
    [error?.code, error?.status, error?.type, error?.message].join(" "),
  ),
});

// A piece of the spoken answer. The type also says how fast to play it.
function sound(part) {
  const { mimeType, data } = part?.inlineData ?? {};
  if (typeof data !== "string" || !/^audio\/pcm\b/i.test(mimeType)) return;
  const rate = Number(/rate=(\d+)/i.exec(mimeType)?.[1] ?? 24000);
  return rate >= 8000 && rate <= 48000 ? { data, rate } : undefined;
}

function google(
  key,
  model,
  preferences,
  tool = baseTool,
  voiceName,
  hearing = {},
) {
  // Realtime audio/video streams can be reordered. For a typed command and
  // after a step, deliver the exact screen and the words together as an
  // ordered user turn.
  const turn = (text, data) => ({
    clientContent: {
      turns: [
        {
          role: "user",
          parts: [{ inlineData: { mimeType: "image/jpeg", data } }, { text }],
        },
      ],
      turnComplete: true,
    },
  });
  return {
    url:
      "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=" +
      encodeURIComponent(key),
    rate: 16000,
    setup: (handle) => ({
      setup: {
        model: "models/" + model,
        generationConfig: {
          responseModalities: ["AUDIO"],
          // Otherwise a video frame counts for only 70 tokens, which is enough
          // to follow what happens but too blurry to hit a small button.
          mediaResolution: "MEDIA_RESOLUTION_HIGH",
          ...(voiceName && {
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName } },
            },
          }),
        },
        systemInstruction: { parts: [{ text: prompt(preferences) }] },
        inputAudioTranscription: hearing,
        outputAudioTranscription: {},
        realtimeInputConfig: {
          automaticActivityDetection: {
            // Live starts very sensitive, and a click or a chair then stops
            // the work.
            startOfSpeechSensitivity: "START_SENSITIVITY_LOW",
            // People pause to find a word. A quarter of a second cut them off.
            silenceDurationMs: 700,
          },
        },
        contextWindowCompression: { slidingWindow: {} },
        sessionResumption: handle ? { handle } : {},
        tools: [
          {
            functionDeclarations: [
              {
                name: tool.name,
                description: tool.description,
                parametersJsonSchema: tool.parameters,
                behavior: "NON_BLOCKING",
              },
            ],
          },
        ],
      },
    }),
    audio: (data) => ({
      realtimeInput: { audio: { mimeType: "audio/pcm;rate=16000", data } },
    }),
    image: (data) => ({
      realtimeInput: { video: { mimeType: "image/jpeg", data } },
    }),
    text: (text, data) => [turn(text, data)],
    // Google shrinks a picture inside of a result to a thumbnail, without
    // saying so. The next click then misses by far. So the results wait
    // silently for the picture, which arrives in full as its own turn.
    results: (calls, data, finished = false, text = nextStep()) => {
      for (const call of calls) call.scheduling = "SILENT";
      const results = { toolResponse: { functionResponses: calls } };
      return finished ? [results] : [results, turn(text, data)];
    },
    read(e) {
      const content = e.serverContent;
      const parts = content?.modelTurn?.parts;
      return {
        ready: !!e.setupComplete,
        resume: e.sessionResumptionUpdate,
        renew: !!e.goAway,
        started: e.voiceActivity?.type === "ACTIVITY_START",
        spoken:
          e.voiceActivity?.type === "ACTIVITY_END" ||
          !!content?.inputTranscription?.text?.trim(),
        transcript: content?.inputTranscription?.text,
        interrupted: content?.interrupted,
        cancelled: e.toolCallCancellation?.ids,
        delta: content?.outputTranscription?.text,
        visible: Array.isArray(parts)
          ? parts
              .filter(
                (part) =>
                  typeof part?.text === "string" &&
                  (part.thought === undefined || part.thought === false),
              )
              .map((part) => part.text)
              .join("")
          : "",
        sound: Array.isArray(parts) ? parts.map(sound).filter(Boolean) : [],
        calls: e.toolCall?.functionCalls,
        done:
          content?.turnComplete && content.interactionStatus !== "IN_PROGRESS",
        ...(e.error && failure(e.error)),
      };
    },
  };
}

function router(key, model, preferences, tool = baseTool) {
  const item = (item) => ({ type: "conversation.item.create", item });
  const message = (part) =>
    item({ type: "message", role: "user", content: [part] });
  const respond = { type: "response.create" };
  return {
    url:
      "wss://openrouter.ai/api/alpha/realtime?model=" +
      encodeURIComponent(model),
    headers: { Authorization: "Bearer " + key, "X-Title": plainName },
    rate: 24000,
    setup: () => ({
      type: "session.update",
      session: {
        type: "realtime",
        output_modalities: ["audio"],
        instructions: prompt(preferences),
        tools: [tool],
        audio: {
          input: {
            format: { type: "audio/pcm", rate: 24000 },
            turn_detection: { type: "server_vad", silence_duration_ms: 260 },
          },
        },
      },
    }),
    audio: (audio) => ({ type: "input_audio_buffer.append", audio }),
    image: (data) =>
      message({
        type: "input_image",
        image_url: "data:image/jpeg;base64," + data,
      }),
    text: (text) => [message({ type: "input_text", text }), respond],
    results: (calls, _data, finished = false) => [
      ...calls.map((c) =>
        item({
          type: "function_call_output",
          call_id: c.id,
          output: c.response.output,
        }),
      ),
      ...(finished ? [] : [respond]),
    ],
    read(e) {
      switch (e.type) {
        case "session.created":
          return { setup: true };
        case "session.updated":
          return { ready: true };
        case "input_audio_buffer.speech_started":
          return { started: true };
        case "input_audio_buffer.speech_stopped":
          return { spoken: true };
        case "conversation.item.input_audio_transcription.completed":
          return { spoken: !!e.transcript?.trim(), transcript: e.transcript };
        case "response.output_audio_transcript.delta":
        case "response.output_text.delta":
          return { delta: e.delta };
        case "response.done": {
          if (e.response.status === "cancelled") return { interrupted: true };
          if (e.response.status !== "completed")
            return failure(e.response.status_details?.error);
          const calls = e.response.output?.filter(
            (i) => i.type === "function_call",
          );
          if (!calls?.length) return { done: true };
          return {
            calls: calls.map((c) => ({
              id: c.call_id,
              name: c.name,
              args: c.status === "completed" ? JSON.parse(c.arguments) : null,
            })),
          };
        }
        case "error":
          return failure(e.error);
        case "openrouter.session.cost":
          return { cost: e.cost_dollars };
        default:
          return {};
      }
    },
  };
}
module.exports = {
  google,
  router,
  usedUp,
  nextStep,
  spokenAgain,
  severalParts,
  nextPart,
  wholeRequest,
  goOn,
  reconnected,
  carriedOn,
  hearingHints,
  unseenYet,
  misheard,
  earlier,
  fromEarlier,
  lookAgain,
};
