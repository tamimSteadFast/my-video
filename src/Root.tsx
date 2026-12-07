import { Composition, Folder } from "remotion";
import { TopKLesson10Video } from "./videos/top-k-lesson-10/TopKLesson10Video";
import {
  TOPK_FPS,
  TOPK_HEIGHT,
  TOPK_LESSON_10_DEFAULT_PROPS,
  TOPK_SCENES,
  TOPK_TOTAL_FRAMES,
  TOPK_WIDTH,
  topKLesson10Schema,
} from "./videos/top-k-lesson-10/config";
import { Scene01TopKIntro as TopKScene01 } from "./videos/top-k-lesson-10/scenes/Scene01TopKIntro";
import { Scene02PromptPredictions as TopKScene02 } from "./videos/top-k-lesson-10/scenes/Scene02PromptPredictions";
import { Scene03CutoffFilter as TopKScene03 } from "./videos/top-k-lesson-10/scenes/Scene03CutoffFilter";
import { Scene04Normalization as TopKScene04 } from "./videos/top-k-lesson-10/scenes/Scene04Normalization";
import { Scene05RandomSampling as TopKScene05 } from "./videos/top-k-lesson-10/scenes/Scene05RandomSampling";
import { Scene06LowVsHighK as TopKScene06 } from "./videos/top-k-lesson-10/scenes/Scene06LowVsHighK";
import { Scene07TopKVsTopP as TopKScene07 } from "./videos/top-k-lesson-10/scenes/Scene07TopKVsTopP";
import { Scene08OutroTopP as TopKScene08 } from "./videos/top-k-lesson-10/scenes/Scene08OutroTopP";
import { TemperatureLesson9Video } from "./videos/temperature-lesson-9/TemperatureLesson9Video";
import {
  TEMPERATURE_LESSON_9_DEFAULT_PROPS,
  TEMP_FPS,
  TEMP_HEIGHT,
  TEMP_SCENES,
  TEMP_TOTAL_FRAMES,
  TEMP_WIDTH,
  temperatureLesson9Schema,
} from "./videos/temperature-lesson-9/config";
import { Scene01ProcessorIntro as TempScene01 } from "./videos/temperature-lesson-9/scenes/Scene01ProcessorIntro";
import { Scene02SamplingCore as TempScene02 } from "./videos/temperature-lesson-9/scenes/Scene02SamplingCore";
import { Scene03LowTempBlue as TempScene03 } from "./videos/temperature-lesson-9/scenes/Scene03LowTempBlue";
import { Scene04HighTempOrange as TempScene04 } from "./videos/temperature-lesson-9/scenes/Scene04HighTempOrange";
import { Scene05ComparisonDual as TempScene05 } from "./videos/temperature-lesson-9/scenes/Scene05ComparisonDual";
import { Scene06ApiConfig as TempScene06 } from "./videos/temperature-lesson-9/scenes/Scene06ApiConfig";
import { Scene07OutroNext as TempScene07 } from "./videos/temperature-lesson-9/scenes/Scene07OutroNext";
import {
  TURF_PROMO_DEFAULT_PROPS,
  TurfPromoVideo,
  turfPromoSchema,
} from "./videos/turf-promo/TurfPromoVideo";
import {
  TURF_FPS,
  TURF_HEIGHT,
  TURF_SCENES,
  TURF_TOTAL_FRAMES,
  TURF_WIDTH,
} from "./videos/turf-promo/timing";
import { Scene01PhoneChaos as TurfScene01 } from "./videos/turf-promo/scenes/Scene01PhoneChaos";
import { Scene02DoubleBooking as TurfScene02 } from "./videos/turf-promo/scenes/Scene02DoubleBooking";
import { Scene03LiveSlots as TurfScene03 } from "./videos/turf-promo/scenes/Scene03LiveSlots";
import { Scene04PaymentTicket as TurfScene04 } from "./videos/turf-promo/scenes/Scene04PaymentTicket";
import { Scene05WaitlistAi as TurfScene05 } from "./videos/turf-promo/scenes/Scene05WaitlistAi";
import { Scene06TodayRoles as TurfScene06 } from "./videos/turf-promo/scenes/Scene06TodayRoles";
import { Scene07ReportsHeatmap as TurfScene07 } from "./videos/turf-promo/scenes/Scene07ReportsHeatmap";
import { Scene08CalmOutro as TurfScene08 } from "./videos/turf-promo/scenes/Scene08CalmOutro";
import { SamplingParametersVideo } from "./videos/sampling-parameters/SamplingParametersVideo";
import {
  SAMPLING_PARAMS_DEFAULT_PROPS,
  SP_FPS,
  SP_HEIGHT,
  SP_SCENES,
  SP_TOTAL_FRAMES,
  SP_WIDTH,
  samplingParamsSchema,
} from "./videos/sampling-parameters/config";
import { Scene01Hook as SpScene01 } from "./videos/sampling-parameters/scenes/Scene01Hook";
import { Scene02Definition as SpScene02 } from "./videos/sampling-parameters/scenes/Scene02Definition";
import { Scene03Probabilities as SpScene03 } from "./videos/sampling-parameters/scenes/Scene03Probabilities";
import { Scene04Temperature as SpScene04 } from "./videos/sampling-parameters/scenes/Scene04Temperature";
import { Scene05TopK as SpScene05 } from "./videos/sampling-parameters/scenes/Scene05TopK";
import { Scene06TopP as SpScene06 } from "./videos/sampling-parameters/scenes/Scene06TopP";
import { Scene07ExtraParams as SpScene07 } from "./videos/sampling-parameters/scenes/Scene07ExtraParams";
import { Scene08Engineering as SpScene08 } from "./videos/sampling-parameters/scenes/Scene08Engineering";
import { Scene09Outro as SpScene09 } from "./videos/sampling-parameters/scenes/Scene09Outro";
import { LlmContextVideo } from "./videos/llm-context/LlmContextVideo";
import {
  CTX_FPS,
  CTX_SCENES,
  CTX_TOTAL_FRAMES,
  LLM_CONTEXT_DEFAULT_PROPS,
  llmContextSchema,
} from "./videos/llm-context/config";
import { Scene01Hook as LlmCtxScene01 } from "./videos/llm-context/scenes/Scene01Hook";
import { Scene02Definition as LlmCtxScene02 } from "./videos/llm-context/scenes/Scene02Definition";
import { Scene03Example as LlmCtxScene03 } from "./videos/llm-context/scenes/Scene03Example";
import { Scene04Sources as LlmCtxScene04 } from "./videos/llm-context/scenes/Scene04Sources";
import { Scene05ContextWindow as LlmCtxScene05 } from "./videos/llm-context/scenes/Scene05ContextWindow";
import { Scene06ContextVsMemory as LlmCtxScene06 } from "./videos/llm-context/scenes/Scene06ContextVsMemory";
import { Scene07ApiAnalogy as LlmCtxScene07 } from "./videos/llm-context/scenes/Scene07ApiAnalogy";
import { Scene08SkillsRoadmap as LlmCtxScene08 } from "./videos/llm-context/scenes/Scene08SkillsRoadmap";
import { Scene09Outro as LlmCtxScene09 } from "./videos/llm-context/scenes/Scene09Outro";
import {
  MainComposition as SshExplainedVideo,
  SSH_DEFAULT_PROPS,
  sshExplainedSchema,
} from "./videos/ssh-explained/MainComposition";
import {
  SSH_FPS,
  SSH_SCENES,
  SSH_TOTAL_FRAMES,
} from "./videos/ssh-explained/timing";
import { Scene01Problem as SshScene01 } from "./videos/ssh-explained/scenes/Scene01Problem";
import { Scene02RemoteControl as SshScene02 } from "./videos/ssh-explained/scenes/Scene02RemoteControl";
import { Scene03SshReveal as SshScene03 } from "./videos/ssh-explained/scenes/Scene03SshReveal";
import { Scene04Architecture as SshScene04 } from "./videos/ssh-explained/scenes/Scene04Architecture";
import { Scene05Encryption as SshScene05 } from "./videos/ssh-explained/scenes/Scene05Encryption";
import { Scene06Authentication as SshScene06 } from "./videos/ssh-explained/scenes/Scene06Authentication";
import { Scene07TerminalDemo as SshScene07 } from "./videos/ssh-explained/scenes/Scene07TerminalDemo";
import { Scene08UseCases as SshScene08 } from "./videos/ssh-explained/scenes/Scene08UseCases";
import { Scene09Security as SshScene09 } from "./videos/ssh-explained/scenes/Scene09Security";
import { Scene10Conclusion as SshScene10 } from "./videos/ssh-explained/scenes/Scene10Conclusion";
import { aiVsAgiSchema, AiVsAgiVideo } from "./videos/ai-vs-agi/AiVsAgiVideo";
import { FPS as AI_VS_AGI_FPS, TOTAL_DURATION_FRAMES as AI_VS_AGI_TOTAL_FRAMES } from "./config/timing";
import { ComponentTest } from "./ComponentTest";
import { ComponentTestPart2 } from "./part2/ComponentTestPart2";
import {
  PART2_DEFAULT_PROPS,
  PART2_DEFAULT_TOTAL_FRAMES,
  PART2_SCENES_META,
  calculateVPSBuildMetadata,
} from "./part2/narration";
import { VPSBuildStory } from "./part2/VPSBuildStory";
import { Scene01 as Part2Scene01 } from "./part2/Scene01";
import { Scene02 as Part2Scene02 } from "./part2/Scene02";
import { Scene03 as Part2Scene03 } from "./part2/Scene03";
import { Scene04 as Part2Scene04 } from "./part2/Scene04";
import { Scene05 as Part2Scene05 } from "./part2/Scene05";
import { Scene06 as Part2Scene06 } from "./part2/Scene06";
import { Scene07 as Part2Scene07 } from "./part2/Scene07";
import { Scene08 as Part2Scene08 } from "./part2/Scene08";
import { Scene09 as Part2Scene09 } from "./part2/Scene09";
import { Scene10 as Part2Scene10 } from "./part2/Scene10";
import {
  DEFAULT_TOTAL_FRAMES,
  DEFAULT_VIDEO_PROPS,
  SCENES_META,
  calculateGitHubActionsMetadata,
} from "./narration";
import { Video } from "./Video";
import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";
import { Scene07 } from "./scenes/Scene07";
import { Scene08 } from "./scenes/Scene08";
import { Scene09 } from "./scenes/Scene09";
import { Scene10 } from "./scenes/Scene10";
import { AiProductVideo } from "./videos/ai-product/AiProductVideo";
import {
  AIP_TOTAL_FRAMES,
  aiProductSchema,
} from "./videos/ai-product/narration";
import { AiEngineerVideo } from "./videos/ai-engineer/AiEngineerVideo";
import {
  AIE_TOTAL_FRAMES,
  aiEngineerSchema,
} from "./videos/ai-engineer/narration";
import { PagePilotPromo } from "./videos/pagepilot-promo/PagePilotPromo";
import { TOTAL_FRAMES as PAGEPILOT_FRAMES } from "./videos/pagepilot-promo/narration";
import { LlmExplainer } from "./videos/llm-explainer/LlmExplainer";
import { LLM_TOTAL_FRAMES } from "./videos/llm-explainer/narration";
import { SshStory, SSH_SCENE_COMPONENTS } from "./videos/ssh-story/SshStory";
import { SSH_FPS, SSH_SCENES, SSH_TOTAL_FRAMES } from "./videos/ssh-story/narration";
import { HelloWorld } from "./videos/hello-world/HelloWorld";
import { Logo } from "./videos/hello-world/Logo";
import { Title } from "./videos/hello-world/Title";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Top-K-Lesson-10">
        <Composition
          id="TopKLesson10Reels"
          component={TopKLesson10Video}
          schema={topKLesson10Schema}
          defaultProps={TOPK_LESSON_10_DEFAULT_PROPS}
          durationInFrames={TOPK_TOTAL_FRAMES}
          fps={TOPK_FPS}
          width={TOPK_WIDTH}
          height={TOPK_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L10-01-TopKIntro"
            component={TopKScene01}
            durationInFrames={TOPK_SCENES[0].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-02-PromptPredictions"
            component={TopKScene02}
            durationInFrames={TOPK_SCENES[1].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-03-CutoffFilter"
            component={TopKScene03}
            durationInFrames={TOPK_SCENES[2].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-04-Normalization"
            component={TopKScene04}
            durationInFrames={TOPK_SCENES[3].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-05-RandomSampling"
            component={TopKScene05}
            durationInFrames={TOPK_SCENES[4].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-06-LowVsHighK"
            component={TopKScene06}
            durationInFrames={TOPK_SCENES[5].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-07-TopKVsTopP"
            component={TopKScene07}
            durationInFrames={TOPK_SCENES[6].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
          <Composition
            id="L10-08-OutroTopP"
            component={TopKScene08}
            durationInFrames={TOPK_SCENES[7].sceneFrames}
            fps={TOPK_FPS}
            width={TOPK_WIDTH}
            height={TOPK_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Temperature-Lesson-9">
        <Composition
          id="TemperatureLesson9Reels"
          component={TemperatureLesson9Video}
          schema={temperatureLesson9Schema}
          defaultProps={TEMPERATURE_LESSON_9_DEFAULT_PROPS}
          durationInFrames={TEMP_TOTAL_FRAMES}
          fps={TEMP_FPS}
          width={TEMP_WIDTH}
          height={TEMP_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L9-01-ProcessorIntro"
            component={TempScene01}
            durationInFrames={TEMP_SCENES[0].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
          <Composition
            id="L9-02-SamplingCore"
            component={TempScene02}
            durationInFrames={TEMP_SCENES[1].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
          <Composition
            id="L9-03-LowTempBlue"
            component={TempScene03}
            durationInFrames={TEMP_SCENES[2].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
          <Composition
            id="L9-04-HighTempOrange"
            component={TempScene04}
            durationInFrames={TEMP_SCENES[3].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
          <Composition
            id="L9-05-ComparisonDual"
            component={TempScene05}
            durationInFrames={TEMP_SCENES[4].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
          <Composition
            id="L9-06-ApiConfig"
            component={TempScene06}
            durationInFrames={TEMP_SCENES[5].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
          <Composition
            id="L9-07-OutroNext"
            component={TempScene07}
            durationInFrames={TEMP_SCENES[6].sceneFrames}
            fps={TEMP_FPS}
            width={TEMP_WIDTH}
            height={TEMP_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Turf-Promo">
        <Composition
          id="TurfPromo"
          component={TurfPromoVideo}
          schema={turfPromoSchema}
          defaultProps={TURF_PROMO_DEFAULT_PROPS}
          durationInFrames={TURF_TOTAL_FRAMES}
          fps={TURF_FPS}
          width={TURF_WIDTH}
          height={TURF_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="TurfScene01"
            component={TurfScene01}
            durationInFrames={TURF_SCENES[0].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene02"
            component={TurfScene02}
            durationInFrames={TURF_SCENES[1].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene03"
            component={TurfScene03}
            durationInFrames={TURF_SCENES[2].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene04"
            component={TurfScene04}
            durationInFrames={TURF_SCENES[3].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene05"
            component={TurfScene05}
            durationInFrames={TURF_SCENES[4].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene06"
            component={TurfScene06}
            durationInFrames={TURF_SCENES[5].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene07"
            component={TurfScene07}
            durationInFrames={TURF_SCENES[6].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
          <Composition
            id="TurfScene08"
            component={TurfScene08}
            durationInFrames={TURF_SCENES[7].durationInFrames}
            fps={TURF_FPS}
            width={TURF_WIDTH}
            height={TURF_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Sampling-Parameters-Lesson-8">
        <Composition
          id="SamplingParametersLesson8Reels"
          component={SamplingParametersVideo}
          schema={samplingParamsSchema}
          defaultProps={SAMPLING_PARAMS_DEFAULT_PROPS}
          durationInFrames={SP_TOTAL_FRAMES}
          fps={SP_FPS}
          width={SP_WIDTH}
          height={SP_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L8-01-Hook"
            component={SpScene01}
            durationInFrames={SP_SCENES[0].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-02-Definition"
            component={SpScene02}
            durationInFrames={SP_SCENES[1].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-03-Probabilities"
            component={SpScene03}
            durationInFrames={SP_SCENES[2].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-04-Temperature"
            component={SpScene04}
            durationInFrames={SP_SCENES[3].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-05-TopK"
            component={SpScene05}
            durationInFrames={SP_SCENES[4].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-06-TopP"
            component={SpScene06}
            durationInFrames={SP_SCENES[5].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-07-ExtraParams"
            component={SpScene07}
            durationInFrames={SP_SCENES[6].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-08-Engineering"
            component={SpScene08}
            durationInFrames={SP_SCENES[7].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
          <Composition
            id="L8-09-Outro"
            component={SpScene09}
            durationInFrames={SP_SCENES[8].sceneFrames}
            fps={SP_FPS}
            width={SP_WIDTH}
            height={SP_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="LLM-Context-Lesson-7">
        <Composition
          id="LlmContextLesson7Reels"
          component={LlmContextVideo}
          schema={llmContextSchema}
          defaultProps={LLM_CONTEXT_DEFAULT_PROPS}
          durationInFrames={CTX_TOTAL_FRAMES}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextLesson7Reels4K"
          component={LlmContextVideo}
          schema={llmContextSchema}
          defaultProps={LLM_CONTEXT_DEFAULT_PROPS}
          durationInFrames={CTX_TOTAL_FRAMES}
          fps={CTX_FPS}
          width={2160}
          height={3840}
        />
        <Composition
          id="LlmContextLesson7YouTube4K"
          component={LlmContextVideo}
          schema={llmContextSchema}
          defaultProps={LLM_CONTEXT_DEFAULT_PROPS}
          durationInFrames={CTX_TOTAL_FRAMES}
          fps={CTX_FPS}
          width={3840}
          height={2160}
        />
        <Composition
          id="LlmContextScene01"
          component={LlmCtxScene01}
          durationInFrames={CTX_SCENES[0].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene02"
          component={LlmCtxScene02}
          durationInFrames={CTX_SCENES[1].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene03"
          component={LlmCtxScene03}
          durationInFrames={CTX_SCENES[2].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene04"
          component={LlmCtxScene04}
          durationInFrames={CTX_SCENES[3].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene05"
          component={LlmCtxScene05}
          durationInFrames={CTX_SCENES[4].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene06"
          component={LlmCtxScene06}
          durationInFrames={CTX_SCENES[5].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene07"
          component={LlmCtxScene07}
          durationInFrames={CTX_SCENES[6].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene08"
          component={LlmCtxScene08}
          durationInFrames={CTX_SCENES[7].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="LlmContextScene09"
          component={LlmCtxScene09}
          durationInFrames={CTX_SCENES[8].sceneFrames}
          fps={CTX_FPS}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="SSH-Explained">
        <Composition
          id="SshExplainedReels"
          component={SshExplainedVideo}
          schema={sshExplainedSchema}
          defaultProps={SSH_DEFAULT_PROPS}
          durationInFrames={SSH_TOTAL_FRAMES}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshExplained"
          component={SshExplainedVideo}
          schema={sshExplainedSchema}
          defaultProps={SSH_DEFAULT_PROPS}
          durationInFrames={SSH_TOTAL_FRAMES}
          fps={SSH_FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="SshScene01"
          component={SshScene01}
          durationInFrames={SSH_SCENES[0].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene02"
          component={SshScene02}
          durationInFrames={SSH_SCENES[1].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene03"
          component={SshScene03}
          durationInFrames={SSH_SCENES[2].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene04"
          component={SshScene04}
          durationInFrames={SSH_SCENES[3].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene05"
          component={SshScene05}
          durationInFrames={SSH_SCENES[4].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene06"
          component={SshScene06}
          durationInFrames={SSH_SCENES[5].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene07"
          component={SshScene07}
          durationInFrames={SSH_SCENES[6].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene08"
          component={SshScene08}
          durationInFrames={SSH_SCENES[7].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene09"
          component={SshScene09}
          durationInFrames={SSH_SCENES[8].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        <Composition
          id="SshScene10"
          component={SshScene10}
          durationInFrames={SSH_SCENES[9].durationFrames}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="AI-vs-AGI-Lesson-6">
        <Composition
          id="AIvsAGI-Landscape"
          component={AiVsAgiVideo}
          schema={aiVsAgiSchema}
          defaultProps={{
            hasVoiceover: true,
            audioMode: "per-scene",
            hasBgm: false,
            hasSfx: true,
            showSubtitles: false,
          }}
          durationInFrames={AI_VS_AGI_TOTAL_FRAMES}
          fps={AI_VS_AGI_FPS}
          width={1920}
          height={1080}
        />
        <Composition
          id="AIvsAGI-Vertical"
          component={AiVsAgiVideo}
          schema={aiVsAgiSchema}
          defaultProps={{
            hasVoiceover: true,
            audioMode: "per-scene",
            hasBgm: false,
            hasSfx: true,
            showSubtitles: false,
          }}
          durationInFrames={AI_VS_AGI_TOTAL_FRAMES}
          fps={AI_VS_AGI_FPS}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="VPS-Build-Story-Part2">
        <Composition
          id="VPSBuildStory"
          component={VPSBuildStory}
          durationInFrames={PART2_DEFAULT_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={PART2_DEFAULT_PROPS}
          calculateMetadata={calculateVPSBuildMetadata}
        />
        <Composition
          id="ComponentTestPart2"
          component={ComponentTestPart2}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene01"
          component={Part2Scene01}
          durationInFrames={PART2_SCENES_META[0].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene02"
          component={Part2Scene02}
          durationInFrames={PART2_SCENES_META[1].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene03"
          component={Part2Scene03}
          durationInFrames={PART2_SCENES_META[2].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene04"
          component={Part2Scene04}
          durationInFrames={PART2_SCENES_META[3].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene05"
          component={Part2Scene05}
          durationInFrames={PART2_SCENES_META[4].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene06"
          component={Part2Scene06}
          durationInFrames={PART2_SCENES_META[5].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene07"
          component={Part2Scene07}
          durationInFrames={PART2_SCENES_META[6].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene08"
          component={Part2Scene08}
          durationInFrames={PART2_SCENES_META[7].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene09"
          component={Part2Scene09}
          durationInFrames={PART2_SCENES_META[8].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Part2Scene10"
          component={Part2Scene10}
          durationInFrames={PART2_SCENES_META[9].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="GitHub-Actions-Story">
        <Composition
          id="GitHubActionsStory"
          component={Video}
          durationInFrames={DEFAULT_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={DEFAULT_VIDEO_PROPS}
          calculateMetadata={calculateGitHubActionsMetadata}
        />
        <Composition
          id="ComponentTest"
          component={ComponentTest}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene01"
          component={Scene01}
          durationInFrames={SCENES_META[0].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene02"
          component={Scene02}
          durationInFrames={SCENES_META[1].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene03"
          component={Scene03}
          durationInFrames={SCENES_META[2].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene04"
          component={Scene04}
          durationInFrames={SCENES_META[3].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene05"
          component={Scene05}
          durationInFrames={SCENES_META[4].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene06"
          component={Scene06}
          durationInFrames={SCENES_META[5].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene07"
          component={Scene07}
          durationInFrames={SCENES_META[6].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene08"
          component={Scene08}
          durationInFrames={SCENES_META[7].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene09"
          component={Scene09}
          durationInFrames={SCENES_META[8].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene10"
          component={Scene10}
          durationInFrames={SCENES_META[9].baseDurationFrames}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="AI-Product-Lesson-3">
        <Composition
          id="AiProductLesson3Vertical"
          component={AiProductVideo}
          schema={aiProductSchema}
          defaultProps={{ showSubtitles: true, showHud: true, cinematicGrain: true }}
          durationInFrames={AIP_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="AiProductLesson3"
          component={AiProductVideo}
          schema={aiProductSchema}
          defaultProps={{ showSubtitles: true, showHud: true, cinematicGrain: true }}
          durationInFrames={AIP_TOTAL_FRAMES}
          fps={30}
          width={3840}
          height={2160}
        />
        <Composition
          id="AiProductLesson3-1080p"
          component={AiProductVideo}
          schema={aiProductSchema}
          defaultProps={{ showSubtitles: true, showHud: true, cinematicGrain: true }}
          durationInFrames={AIP_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="AI-Engineer-Lesson-1">
        <Composition
          id="AiEngineerLesson1"
          component={AiEngineerVideo}
          schema={aiEngineerSchema}
          defaultProps={{ showSubtitles: true }}
          durationInFrames={AIE_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="PagePilot">
        <Composition
          id="PromoVertical"
          component={PagePilotPromo}
          durationInFrames={PAGEPILOT_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PromoWide"
          component={PagePilotPromo}
          durationInFrames={PAGEPILOT_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="LLM-Lesson-1">
        <Composition
          id="LlmExplainer"
          component={LlmExplainer}
          durationInFrames={LLM_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="LlmExplainerMobile"
          component={LlmExplainer}
          durationInFrames={LLM_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="SSH-Story">
        <Composition
          id="SshStory"
          component={SshStory}
          durationInFrames={SSH_TOTAL_FRAMES}
          fps={SSH_FPS}
          width={1080}
          height={1920}
        />
        {SSH_SCENES.map((sc, i) => (
          <Composition
            key={sc.id}
            id={`SshScene${String(sc.id).padStart(2, "0")}`}
            component={SSH_SCENE_COMPONENTS[i] as React.FC}
            durationInFrames={sc.frames}
            fps={SSH_FPS}
            width={1080}
            height={1920}
          />
        ))}
      </Folder>

      <Folder name="Examples">
        <Composition
          id="HelloWorld"
          component={HelloWorld}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
    </>
  );
};
