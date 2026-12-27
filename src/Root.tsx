import { Composition, Folder, Still } from "remotion";
import { FunctionCallingLesson31Video } from "./videos/function-calling-lesson-31/FunctionCallingLesson31Video";
import { FunctionCallingLesson31Thumbnail } from "./videos/function-calling-lesson-31/FunctionCallingLesson31Thumbnail";
import {
  FC31_FPS,
  FC31_HEIGHT,
  FC31_TOTAL_FRAMES,
  FC31_WIDTH,
  functionCallingLesson31Schema,
} from "./videos/function-calling-lesson-31/config";
import { CoTPromptingLesson31Video } from "./videos/cot-prompting-lesson-31/CoTPromptingLesson31Video";
import { CoTPromptingLesson31Thumbnail } from "./videos/cot-prompting-lesson-31/CoTPromptingLesson31Thumbnail";
import {
  COT31_FPS,
  COT31_HEIGHT,
  COT31_TOTAL_FRAMES,
  COT31_WIDTH,
  cotPromptingLesson31Schema,
} from "./videos/cot-prompting-lesson-31/config";
import { ReActPromptingLesson30Video } from "./videos/react-prompting-lesson-30/ReActPromptingLesson30Video";
import { ReActPromptingLesson30Thumbnail } from "./videos/react-prompting-lesson-30/ReActPromptingLesson30Thumbnail";
import {
  RA30_FPS,
  RA30_HEIGHT,
  RA30_TOTAL_FRAMES,
  RA30_WIDTH,
  reactPromptingLesson30Schema,
} from "./videos/react-prompting-lesson-30/config";
import { FewShotPromptingLesson29Video } from "./videos/few-shot-prompting-lesson-29/FewShotPromptingLesson29Video";
import { FewShotPromptingLesson29Thumbnail } from "./videos/few-shot-prompting-lesson-29/FewShotPromptingLesson29Thumbnail";
import {
  FS29_FPS,
  FS29_HEIGHT,
  FS29_TOTAL_FRAMES,
  FS29_WIDTH,
  fewShotPromptingLesson29Schema,
} from "./videos/few-shot-prompting-lesson-29/config";
import { ZeroShotPromptingLesson28Video } from "./videos/zero-shot-prompting-lesson-28/ZeroShotPromptingLesson28Video";
import {
  ZS28_FPS,
  ZS28_HEIGHT,
  ZS28_TOTAL_FRAMES,
  ZS28_WIDTH,
  zeroShotPromptingLesson28Schema,
} from "./videos/zero-shot-prompting-lesson-28/config";
import { StructuredOutputsLesson27Video } from "./videos/structured-outputs-lesson-27/StructuredOutputsLesson27Video";
import {
  SO27_FPS,
  SO27_HEIGHT,
  SO27_TOTAL_FRAMES,
  SO27_WIDTH,
  structuredOutputsLesson27Schema,
} from "./videos/structured-outputs-lesson-27/config";
import { ConstrainingPromptsLesson26Video } from "./videos/constraining-prompts-lesson-26/ConstrainingPromptsLesson26Video";
import {
  CP26_FPS,
  CP26_HEIGHT,
  CP26_TOTAL_FRAMES,
  CP26_WIDTH,
  constrainingPromptsLesson26Schema,
} from "./videos/constraining-prompts-lesson-26/config";
import { RoleBehaviorLesson25Video } from "./videos/role-behavior-lesson-25/RoleBehaviorLesson25Video";
import {
  RB25_FPS,
  RB25_HEIGHT,
  RB25_TOTAL_FRAMES,
  RB25_WIDTH,
  roleBehaviorLesson25Schema,
} from "./videos/role-behavior-lesson-25/config";
import { InferenceEngineeringLesson24Video } from "./videos/inference-engineering-lesson-24/InferenceEngineeringLesson24Video";
import {
  INF24_FPS,
  INF24_HEIGHT,
  INF24_TOTAL_FRAMES,
  INF24_WIDTH,
  inferenceEngineeringLesson24Schema,
} from "./videos/inference-engineering-lesson-24/config";
import { ContextEngineeringLesson22Video } from "./videos/context-engineering-lesson-22/ContextEngineeringLesson22Video";
import {
  CE_FPS,
  CE_HEIGHT,
  CE_TOTAL_FRAMES,
  CE_WIDTH,
  contextEngineeringLesson22Schema,
} from "./videos/context-engineering-lesson-22/config";
import { PromptEngineeringLesson21Video } from "./videos/prompt-engineering-lesson-21/PromptEngineeringLesson21Video";
import {
  PE_FPS,
  PE_HEIGHT,
  PE_TOTAL_FRAMES,
  PE_WIDTH,
  promptEngineeringLesson21Schema,
} from "./videos/prompt-engineering-lesson-21/config";
import { FineTuningLesson20Video } from "./videos/fine-tuning-lesson-20/FineTuningLesson20Video";
import {
  FT_FPS,
  FT_HEIGHT,
  FT_TOTAL_FRAMES,
  FT_WIDTH,
  fineTuningLesson20Schema,
} from "./videos/fine-tuning-lesson-20/config";
import { HarnessEngineeringLesson23Video } from "./videos/harness-engineering-lesson-23/HarnessEngineeringLesson23Video";
import {
  HE_FPS,
  HE_HEIGHT,
  HE_TOTAL_FRAMES,
  HE_WIDTH,
  harnessEngineeringLesson23Schema,
} from "./videos/harness-engineering-lesson-23/config";
import { ContextWindowLesson19Video } from "./videos/context-window-lesson-19/ContextWindowLesson19Video";
import {
  CW_FPS,
  CW_HEIGHT,
  CW_TOTAL_FRAMES,
  CW_WIDTH,
  contextWindowLesson19Schema,
} from "./videos/context-window-lesson-19/config";
import { RagLesson18Video } from "./videos/rag-lesson-18/RagLesson18Video";
import { RAG_FPS, RAG_HEIGHT, RAG_TOTAL_FRAMES, RAG_WIDTH, ragLesson18Schema } from "./videos/rag-lesson-18/config";
import { AiAgentLesson17Video } from "./videos/ai-agent-lesson-17/AiAgentLesson17Video";
import {
  AGT_FPS,
  AGT_HEIGHT,
  AGT_SCENES,
  AGT_TOTAL_FRAMES,
  AGT_WIDTH,
  aiAgentLesson17Schema,
} from "./videos/ai-agent-lesson-17/config";
import { Scene01ResearchHook as AgtScene01 } from "./videos/ai-agent-lesson-17/scenes/Scene01ResearchHook";
import { Scene02AutonomousDef as AgtScene02 } from "./videos/ai-agent-lesson-17/scenes/Scene02AutonomousDef";
import { Scene03AgentLoop as AgtScene03 } from "./videos/ai-agent-lesson-17/scenes/Scene03AgentLoop";
import { Scene04CoreComponents as AgtScene04 } from "./videos/ai-agent-lesson-17/scenes/Scene04CoreComponents";
import { Scene05ChatbotVsAgent as AgtScene05 } from "./videos/ai-agent-lesson-17/scenes/Scene05ChatbotVsAgent";
import { Scene06UseCasesStack as AgtScene06 } from "./videos/ai-agent-lesson-17/scenes/Scene06UseCasesStack";
import { Scene07ProductionOutro as AgtScene07 } from "./videos/ai-agent-lesson-17/scenes/Scene07ProductionOutro";
import { VectorDbLesson16Video } from "./videos/vector-db-lesson-16/VectorDbLesson16Video";
import {
  VDB_FPS,
  VDB_HEIGHT,
  VDB_SCENES,
  VDB_TOTAL_FRAMES,
  VDB_WIDTH,
  vectorDbLesson16Schema,
} from "./videos/vector-db-lesson-16/config";
import { Scene01ChatbotHook as VdbScene01 } from "./videos/vector-db-lesson-16/scenes/Scene01ChatbotHook";
import { Scene02VectorDbDefinition as VdbScene02 } from "./videos/vector-db-lesson-16/scenes/Scene02VectorDbDefinition";
import { Scene03WhatIsVector as VdbScene03 } from "./videos/vector-db-lesson-16/scenes/Scene03WhatIsVector";
import { Scene04SemanticSimilarityDemo as VdbScene04 } from "./videos/vector-db-lesson-16/scenes/Scene04SemanticSimilarityDemo";
import { Scene05SimilarityMath as VdbScene05 } from "./videos/vector-db-lesson-16/scenes/Scene05SimilarityMath";
import { Scene06AnnIndexing as VdbScene06 } from "./videos/vector-db-lesson-16/scenes/Scene06AnnIndexing";
import { Scene07VectorDbEcosystem as VdbScene07 } from "./videos/vector-db-lesson-16/scenes/Scene07VectorDbEcosystem";
import { Scene08RagPipeline as VdbScene08 } from "./videos/vector-db-lesson-16/scenes/Scene08RagPipeline";
import { Scene09EngineerRoadmap as VdbScene09 } from "./videos/vector-db-lesson-16/scenes/Scene09EngineerRoadmap";
import { Scene10JourneyOutro as VdbScene10 } from "./videos/vector-db-lesson-16/scenes/Scene10JourneyOutro";
import { InferenceLesson15Video } from "./videos/inference-lesson-15/InferenceLesson15Video";
import {
  INF_FPS,
  INF_HEIGHT,
  INF_SCENES,
  INF_TOTAL_FRAMES,
  INF_WIDTH,
  inferenceLesson15Schema,
} from "./videos/inference-lesson-15/config";
import { Scene01AutonomousHook as InfScene01 } from "./videos/inference-lesson-15/scenes/Scene01AutonomousHook";
import { Scene02InferenceDefinition as InfScene02 } from "./videos/inference-lesson-15/scenes/Scene02InferenceDefinition";
import { Scene03TrafficSignTraining as InfScene03 } from "./videos/inference-lesson-15/scenes/Scene03TrafficSignTraining";
import { Scene04LivePrediction as InfScene04 } from "./videos/inference-lesson-15/scenes/Scene04LivePrediction";
import { Scene05TrainingVsInference as InfScene05 } from "./videos/inference-lesson-15/scenes/Scene05TrainingVsInference";
import { Scene06BackendApiFlow as InfScene06 } from "./videos/inference-lesson-15/scenes/Scene06BackendApiFlow";
import { Scene07ProductionMetrics as InfScene07 } from "./videos/inference-lesson-15/scenes/Scene07ProductionMetrics";
import { Scene08InferenceOutro as InfScene08 } from "./videos/inference-lesson-15/scenes/Scene08InferenceOutro";
import { TrainingLesson14Video } from "./videos/training-lesson-14/TrainingLesson14Video";
import {
  TRN_FPS,
  TRN_HEIGHT,
  TRN_LESSON_14_DEFAULT_PROPS,
  TRN_SCENES,
  TRN_TOTAL_FRAMES,
  TRN_WIDTH,
  trainingLesson14Schema,
} from "./videos/training-lesson-14/config";
import { Scene01TrainingHook as TrnScene01 } from "./videos/training-lesson-14/scenes/Scene01TrainingHook";
import { Scene02ModelNeuralFlow as TrnScene02 } from "./videos/training-lesson-14/scenes/Scene02ModelNeuralFlow";
import { Scene03CatDogDataset as TrnScene03 } from "./videos/training-lesson-14/scenes/Scene03CatDogDataset";
import { Scene04PredictionAndLoss as TrnScene04 } from "./videos/training-lesson-14/scenes/Scene04PredictionAndLoss";
import { Scene05ParameterUpdate as TrnScene05 } from "./videos/training-lesson-14/scenes/Scene05ParameterUpdate";
import { Scene06RepeatedTrainingEpoch as TrnScene06 } from "./videos/training-lesson-14/scenes/Scene06RepeatedTrainingEpoch";
import { Scene07Generalization as TrnScene07 } from "./videos/training-lesson-14/scenes/Scene07Generalization";
import { Scene08EngineerPillars as TrnScene08 } from "./videos/training-lesson-14/scenes/Scene08EngineerPillars";
import { Scene09OutroJourney as TrnScene09 } from "./videos/training-lesson-14/scenes/Scene09OutroJourney";
import { EmbeddingsLesson13Video } from "./videos/embeddings-lesson-13/EmbeddingsLesson13Video";
import {
  EMB_FPS,
  EMB_HEIGHT,
  EMB_LESSON_13_DEFAULT_PROPS,
  EMB_SCENES,
  EMB_TOTAL_FRAMES,
  EMB_WIDTH,
  embeddingsLesson13Schema,
} from "./videos/embeddings-lesson-13/config";
import { Scene01MeaningHook as EmbScene01 } from "./videos/embeddings-lesson-13/scenes/Scene01MeaningHook";
import { Scene02EmbeddingConcept as EmbScene02 } from "./videos/embeddings-lesson-13/scenes/Scene02EmbeddingConcept";
import { Scene03KingQueenApple as EmbScene03 } from "./videos/embeddings-lesson-13/scenes/Scene03KingQueenApple";
import { Scene04SemanticSpace3D as EmbScene04 } from "./videos/embeddings-lesson-13/scenes/Scene04SemanticSpace3D";
import { Scene05VectorDimensions as EmbScene05 } from "./videos/embeddings-lesson-13/scenes/Scene05VectorDimensions";
import { Scene06CosineSimilarity as EmbScene06 } from "./videos/embeddings-lesson-13/scenes/Scene06CosineSimilarity";
import { Scene07UseCasesAndRag as EmbScene07 } from "./videos/embeddings-lesson-13/scenes/Scene07UseCasesAndRag";
import { Scene08RagPipeline as EmbScene08 } from "./videos/embeddings-lesson-13/scenes/Scene08RagPipeline";
import { Scene09EngineerStack as EmbScene09 } from "./videos/embeddings-lesson-13/scenes/Scene09EngineerStack";
import { Scene10VectorDbOutro as EmbScene10 } from "./videos/embeddings-lesson-13/scenes/Scene10VectorDbOutro";
import { RepetitionPenaltiesLesson12Video } from "./videos/repetition-penalties-lesson-12/RepetitionPenaltiesLesson12Video";
import {
  REP_FPS,
  REP_HEIGHT,
  REP_LESSON_12_DEFAULT_PROPS,
  REP_SCENES,
  REP_TOTAL_FRAMES,
  REP_WIDTH,
  repetitionPenaltiesLesson12Schema,
} from "./videos/repetition-penalties-lesson-12/config";
import { Scene01RepeatHook as RepScene01 } from "./videos/repetition-penalties-lesson-12/scenes/Scene01RepeatHook";
import { Scene02PenaltiesConcept as RepScene02 } from "./videos/repetition-penalties-lesson-12/scenes/Scene02PenaltiesConcept";
import { Scene03FrequencyPenalty as RepScene03 } from "./videos/repetition-penalties-lesson-12/scenes/Scene03FrequencyPenalty";
import { Scene04PresencePenalty as RepScene04 } from "./videos/repetition-penalties-lesson-12/scenes/Scene04PresencePenalty";
import { Scene05FreqVsPresence as RepScene05 } from "./videos/repetition-penalties-lesson-12/scenes/Scene05FreqVsPresence";
import { Scene06BlogWriterDemo as RepScene06 } from "./videos/repetition-penalties-lesson-12/scenes/Scene06BlogWriterDemo";
import { Scene07OverPenaltyWarning as RepScene07 } from "./videos/repetition-penalties-lesson-12/scenes/Scene07OverPenaltyWarning";
import { Scene08EngineerOutro as RepScene08 } from "./videos/repetition-penalties-lesson-12/scenes/Scene08EngineerOutro";
import { TopPLesson11Video } from "./videos/top-p-lesson-11/TopPLesson11Video";
import {
  TOPP_FPS,
  TOPP_HEIGHT,
  TOPP_LESSON_11_DEFAULT_PROPS,
  TOPP_SCENES,
  TOPP_TOTAL_FRAMES,
  TOPP_WIDTH,
  topPLesson11Schema,
} from "./videos/top-p-lesson-11/config";
import { Scene01ChatGptHook as TopPScene01 } from "./videos/top-p-lesson-11/scenes/Scene01ChatGptHook";
import { Scene02NucleusConcept as TopPScene02 } from "./videos/top-p-lesson-11/scenes/Scene02NucleusConcept";
import { Scene03TokenProbabilities as TopPScene03 } from "./videos/top-p-lesson-11/scenes/Scene03TokenProbabilities";
import { Scene04CumulativeThreshold as TopPScene04 } from "./videos/top-p-lesson-11/scenes/Scene04CumulativeThreshold";
import { Scene05DynamicAndNormalize as TopPScene05 } from "./videos/top-p-lesson-11/scenes/Scene05DynamicAndNormalize";
import { Scene06TopKVsTopP as TopPScene06 } from "./videos/top-p-lesson-11/scenes/Scene06TopKVsTopP";
import { Scene07TopPSpectrum as TopPScene07 } from "./videos/top-p-lesson-11/scenes/Scene07TopPSpectrum";
import { Scene08EngineerUseCases as TopPScene08 } from "./videos/top-p-lesson-11/scenes/Scene08EngineerUseCases";
import { Scene09OutroQuestion as TopPScene09 } from "./videos/top-p-lesson-11/scenes/Scene09OutroQuestion";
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
import {
  SSH_FPS as SSH_STORY_FPS,
  SSH_SCENES as SSH_STORY_SCENES,
  SSH_TOTAL_FRAMES as SSH_STORY_TOTAL_FRAMES,
} from "./videos/ssh-story/narration";
import { HelloWorld } from "./videos/hello-world/HelloWorld";
import { Logo } from "./videos/hello-world/Logo";
import { Title } from "./videos/hello-world/Title";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Function-Calling-Lesson-31">
        <Composition
          id="FunctionCallingLesson31Reels"
          component={FunctionCallingLesson31Video}
          schema={functionCallingLesson31Schema}
          defaultProps={{
            hasVoiceover: true,
            hasBgm: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={FC31_TOTAL_FRAMES}
          fps={FC31_FPS}
          width={FC31_WIDTH}
          height={FC31_HEIGHT}
        />
        <Still
          id="FunctionCallingLesson31Thumbnail"
          component={FunctionCallingLesson31Thumbnail}
          width={FC31_WIDTH}
          height={FC31_HEIGHT}
        />
      </Folder>
      <Folder name="CoT-Prompting-Lesson-31">
        <Composition
          id="CoTPromptingLesson31Reels"
          component={CoTPromptingLesson31Video}
          schema={cotPromptingLesson31Schema}
          defaultProps={{
            hasVoiceover: true,
            hasBgm: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={COT31_TOTAL_FRAMES}
          fps={COT31_FPS}
          width={COT31_WIDTH}
          height={COT31_HEIGHT}
        />
        <Still
          id="CoTPromptingLesson31Thumbnail"
          component={CoTPromptingLesson31Thumbnail}
          width={COT31_WIDTH}
          height={COT31_HEIGHT}
        />
      </Folder>
      <Folder name="ReAct-Prompting-Lesson-30">
        <Composition
          id="ReActPromptingLesson30Reels"
          component={ReActPromptingLesson30Video}
          schema={reactPromptingLesson30Schema}
          defaultProps={{
            hasVoiceover: true,
            hasBgm: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={RA30_TOTAL_FRAMES}
          fps={RA30_FPS}
          width={RA30_WIDTH}
          height={RA30_HEIGHT}
        />
        <Still
          id="ReActPromptingLesson30Thumbnail"
          component={ReActPromptingLesson30Thumbnail}
          width={RA30_WIDTH}
          height={RA30_HEIGHT}
        />
      </Folder>
      <Folder name="Few-Shot-Prompting-Lesson-29">
        <Composition
          id="FewShotPromptingLesson29Reels"
          component={FewShotPromptingLesson29Video}
          schema={fewShotPromptingLesson29Schema}
          defaultProps={{
            hasVoiceover: true,
            hasBgm: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={FS29_TOTAL_FRAMES}
          fps={FS29_FPS}
          width={FS29_WIDTH}
          height={FS29_HEIGHT}
        />
        <Still
          id="FewShotPromptingLesson29Thumbnail"
          component={FewShotPromptingLesson29Thumbnail}
          width={FS29_WIDTH}
          height={FS29_HEIGHT}
        />
      </Folder>
      <Folder name="Zero-Shot-Prompting-Lesson-28">
        <Composition
          id="ZeroShotPromptingLesson28Reels"
          component={ZeroShotPromptingLesson28Video}
          schema={zeroShotPromptingLesson28Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={ZS28_TOTAL_FRAMES}
          fps={ZS28_FPS}
          width={ZS28_WIDTH}
          height={ZS28_HEIGHT}
        />
      </Folder>
      <Folder name="Structured-Outputs-Lesson-27">
        <Composition
          id="StructuredOutputsLesson27Reels"
          component={StructuredOutputsLesson27Video}
          schema={structuredOutputsLesson27Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={SO27_TOTAL_FRAMES}
          fps={SO27_FPS}
          width={SO27_WIDTH}
          height={SO27_HEIGHT}
        />
      </Folder>
      <Folder name="Constraining-Prompts-Lesson-26">
        <Composition
          id="ConstrainingPromptsLesson26Reels"
          component={ConstrainingPromptsLesson26Video}
          schema={constrainingPromptsLesson26Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={CP26_TOTAL_FRAMES}
          fps={CP26_FPS}
          width={CP26_WIDTH}
          height={CP26_HEIGHT}
        />
      </Folder>
      <Folder name="Role-Behavior-Lesson-25">
        <Composition
          id="RoleBehaviorLesson25Reels"
          component={RoleBehaviorLesson25Video}
          schema={roleBehaviorLesson25Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={RB25_TOTAL_FRAMES}
          fps={RB25_FPS}
          width={RB25_WIDTH}
          height={RB25_HEIGHT}
        />
      </Folder>
      <Folder name="Inference-Engineering-Lesson-24">
        <Composition
          id="InferenceEngineeringLesson24Reels"
          component={InferenceEngineeringLesson24Video}
          schema={inferenceEngineeringLesson24Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={INF24_TOTAL_FRAMES}
          fps={INF24_FPS}
          width={INF24_WIDTH}
          height={INF24_HEIGHT}
        />
      </Folder>
      <Folder name="Context-Engineering-Lesson-22">
        <Composition
          id="ContextEngineeringLesson22Reels"
          component={ContextEngineeringLesson22Video}
          schema={contextEngineeringLesson22Schema}
          defaultProps={{ hasVoiceover: true, hasSfx: true, showSubtitles: true, showSafeZoneGuides: false }}
          durationInFrames={CE_TOTAL_FRAMES}
          fps={CE_FPS}
          width={CE_WIDTH}
          height={CE_HEIGHT}
        />
      </Folder>
      <Folder name="Prompt-Engineering-Lesson-21">
        <Composition
          id="PromptEngineeringLesson21Reels"
          component={PromptEngineeringLesson21Video}
          schema={promptEngineeringLesson21Schema}
          defaultProps={{ hasVoiceover: true, hasSfx: true, showSubtitles: true, showSafeZoneGuides: false }}
          durationInFrames={PE_TOTAL_FRAMES}
          fps={PE_FPS}
          width={PE_WIDTH}
          height={PE_HEIGHT}
        />
      </Folder>
      <Folder name="Fine-Tuning-Lesson-20">
        <Composition
          id="FineTuningLesson20Reels"
          component={FineTuningLesson20Video}
          schema={fineTuningLesson20Schema}
          defaultProps={{ hasVoiceover: true, hasSfx: true, showSubtitles: true, showSafeZoneGuides: false }}
          durationInFrames={FT_TOTAL_FRAMES}
          fps={FT_FPS}
          width={FT_WIDTH}
          height={FT_HEIGHT}
        />
      </Folder>
      <Folder name="Harness-Engineering-Lesson-23">
        <Composition
          id="HarnessEngineeringLesson23Reels"
          component={HarnessEngineeringLesson23Video}
          schema={harnessEngineeringLesson23Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSubtitles: true,
            showSafeZoneGuides: false,
          }}
          durationInFrames={HE_TOTAL_FRAMES}
          fps={HE_FPS}
          width={HE_WIDTH}
          height={HE_HEIGHT}
        />
      </Folder>
      <Folder name="Context-Window-Lesson-19">
        <Composition
          id="ContextWindowLesson19Reels"
          component={ContextWindowLesson19Video}
          schema={contextWindowLesson19Schema}
          defaultProps={{ hasVoiceover: true, hasSfx: true, showSubtitles: true, showSafeZoneGuides: false }}
          durationInFrames={CW_TOTAL_FRAMES}
          fps={CW_FPS}
          width={CW_WIDTH}
          height={CW_HEIGHT}
        />
      </Folder>
      <Folder name="RAG-Lesson-18">
        <Composition
          id="RagLesson18Reels"
          component={RagLesson18Video}
          schema={ragLesson18Schema}
          defaultProps={{ hasVoiceover: true, hasSfx: true, showSubtitles: true, showSafeZoneGuides: false }}
          durationInFrames={RAG_TOTAL_FRAMES}
          fps={RAG_FPS}
          width={RAG_WIDTH}
          height={RAG_HEIGHT}
        />
      </Folder>
      <Folder name="AI-Agent-Lesson-17">
        <Composition
          id="AiAgentLesson17Reels"
          component={AiAgentLesson17Video}
          schema={aiAgentLesson17Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSafeZoneGuides: false,
            showSubtitles: true,
          }}
          durationInFrames={AGT_TOTAL_FRAMES}
          fps={AGT_FPS}
          width={AGT_WIDTH}
          height={AGT_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L17-01-ResearchHook"
            component={AgtScene01}
            durationInFrames={AGT_SCENES[0].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
          <Composition
            id="L17-02-AutonomousDef"
            component={AgtScene02}
            durationInFrames={AGT_SCENES[1].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
          <Composition
            id="L17-03-AgentLoop"
            component={AgtScene03}
            durationInFrames={AGT_SCENES[2].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
          <Composition
            id="L17-04-CoreComponents"
            component={AgtScene04}
            durationInFrames={AGT_SCENES[3].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
          <Composition
            id="L17-05-ChatbotVsAgent"
            component={AgtScene05}
            durationInFrames={AGT_SCENES[4].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
          <Composition
            id="L17-06-UseCasesStack"
            component={AgtScene06}
            durationInFrames={AGT_SCENES[5].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
          <Composition
            id="L17-07-ProductionOutro"
            component={AgtScene07}
            durationInFrames={AGT_SCENES[6].sceneFrames}
            fps={AGT_FPS}
            width={AGT_WIDTH}
            height={AGT_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="VectorDB-Lesson-16">
        <Composition
          id="VectorDbLesson16Reels"
          component={VectorDbLesson16Video}
          schema={vectorDbLesson16Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSafeZoneGuides: false,
            showSubtitles: true,
          }}
          durationInFrames={VDB_TOTAL_FRAMES}
          fps={VDB_FPS}
          width={VDB_WIDTH}
          height={VDB_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L16-01-ChatbotHook"
            component={VdbScene01}
            durationInFrames={VDB_SCENES[0].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-02-VectorDbDefinition"
            component={VdbScene02}
            durationInFrames={VDB_SCENES[1].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-03-WhatIsVector"
            component={VdbScene03}
            durationInFrames={VDB_SCENES[2].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-04-SemanticSimilarityDemo"
            component={VdbScene04}
            durationInFrames={VDB_SCENES[3].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-05-SimilarityMath"
            component={VdbScene05}
            durationInFrames={VDB_SCENES[4].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-06-AnnIndexing"
            component={VdbScene06}
            durationInFrames={VDB_SCENES[5].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-07-VectorDbEcosystem"
            component={VdbScene07}
            durationInFrames={VDB_SCENES[6].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-08-RagPipeline"
            component={VdbScene08}
            durationInFrames={VDB_SCENES[7].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-09-EngineerRoadmap"
            component={VdbScene09}
            durationInFrames={VDB_SCENES[8].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
          <Composition
            id="L16-10-JourneyOutro"
            component={VdbScene10}
            durationInFrames={VDB_SCENES[9].sceneFrames}
            fps={VDB_FPS}
            width={VDB_WIDTH}
            height={VDB_HEIGHT}
          />
        </Folder>
      </Folder>
      <Folder name="Inference-Lesson-15">
        <Composition
          id="InferenceLesson15Reels"
          component={InferenceLesson15Video}
          schema={inferenceLesson15Schema}
          defaultProps={{
            hasVoiceover: true,
            hasSfx: true,
            showSafeZoneGuides: false,
            showSubtitles: true,
          }}
          durationInFrames={INF_TOTAL_FRAMES}
          fps={INF_FPS}
          width={INF_WIDTH}
          height={INF_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L15-01-AutonomousHook"
            component={InfScene01}
            durationInFrames={INF_SCENES[0].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-02-InferenceDefinition"
            component={InfScene02}
            durationInFrames={INF_SCENES[1].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-03-TrafficSignTraining"
            component={InfScene03}
            durationInFrames={INF_SCENES[2].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-04-LivePrediction"
            component={InfScene04}
            durationInFrames={INF_SCENES[3].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-05-TrainingVsInference"
            component={InfScene05}
            durationInFrames={INF_SCENES[4].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-06-BackendApiFlow"
            component={InfScene06}
            durationInFrames={INF_SCENES[5].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-07-ProductionMetrics"
            component={InfScene07}
            durationInFrames={INF_SCENES[6].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
          <Composition
            id="L15-08-InferenceOutro"
            component={InfScene08}
            durationInFrames={INF_SCENES[7].sceneFrames}
            fps={INF_FPS}
            width={INF_WIDTH}
            height={INF_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Training-Lesson-14">
        <Composition
          id="TrainingLesson14Reels"
          component={TrainingLesson14Video}
          schema={trainingLesson14Schema}
          defaultProps={TRN_LESSON_14_DEFAULT_PROPS}
          durationInFrames={TRN_TOTAL_FRAMES}
          fps={TRN_FPS}
          width={TRN_WIDTH}
          height={TRN_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L14-01-TrainingHook"
            component={TrnScene01}
            durationInFrames={TRN_SCENES[0].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-02-ModelNeuralFlow"
            component={TrnScene02}
            durationInFrames={TRN_SCENES[1].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-03-CatDogDataset"
            component={TrnScene03}
            durationInFrames={TRN_SCENES[2].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-04-PredictionAndLoss"
            component={TrnScene04}
            durationInFrames={TRN_SCENES[3].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-05-ParameterUpdate"
            component={TrnScene05}
            durationInFrames={TRN_SCENES[4].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-06-RepeatedTrainingEpoch"
            component={TrnScene06}
            durationInFrames={TRN_SCENES[5].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-07-Generalization"
            component={TrnScene07}
            durationInFrames={TRN_SCENES[6].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-08-EngineerPillars"
            component={TrnScene08}
            durationInFrames={TRN_SCENES[7].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
          <Composition
            id="L14-09-OutroJourney"
            component={TrnScene09}
            durationInFrames={TRN_SCENES[8].sceneFrames}
            fps={TRN_FPS}
            width={TRN_WIDTH}
            height={TRN_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Embeddings-Lesson-13">
        <Composition
          id="EmbeddingsLesson13Reels"
          component={EmbeddingsLesson13Video}
          schema={embeddingsLesson13Schema}
          defaultProps={EMB_LESSON_13_DEFAULT_PROPS}
          durationInFrames={EMB_TOTAL_FRAMES}
          fps={EMB_FPS}
          width={EMB_WIDTH}
          height={EMB_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L13-01-MeaningHook"
            component={EmbScene01}
            durationInFrames={EMB_SCENES[0].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-02-EmbeddingConcept"
            component={EmbScene02}
            durationInFrames={EMB_SCENES[1].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-03-KingQueenApple"
            component={EmbScene03}
            durationInFrames={EMB_SCENES[2].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-04-SemanticSpace3D"
            component={EmbScene04}
            durationInFrames={EMB_SCENES[3].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-05-VectorDimensions"
            component={EmbScene05}
            durationInFrames={EMB_SCENES[4].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-06-CosineSimilarity"
            component={EmbScene06}
            durationInFrames={EMB_SCENES[5].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-07-UseCasesAndRag"
            component={EmbScene07}
            durationInFrames={EMB_SCENES[6].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-08-RagPipeline"
            component={EmbScene08}
            durationInFrames={EMB_SCENES[7].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-09-EngineerStack"
            component={EmbScene09}
            durationInFrames={EMB_SCENES[8].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
          <Composition
            id="L13-10-VectorDbOutro"
            component={EmbScene10}
            durationInFrames={EMB_SCENES[9].sceneFrames}
            fps={EMB_FPS}
            width={EMB_WIDTH}
            height={EMB_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Repetition-Penalties-Lesson-12">
        <Composition
          id="RepetitionPenaltiesLesson12Reels"
          component={RepetitionPenaltiesLesson12Video}
          schema={repetitionPenaltiesLesson12Schema}
          defaultProps={REP_LESSON_12_DEFAULT_PROPS}
          durationInFrames={REP_TOTAL_FRAMES}
          fps={REP_FPS}
          width={REP_WIDTH}
          height={REP_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L12-01-RepeatHook"
            component={RepScene01}
            durationInFrames={REP_SCENES[0].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-02-PenaltiesConcept"
            component={RepScene02}
            durationInFrames={REP_SCENES[1].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-03-FrequencyPenalty"
            component={RepScene03}
            durationInFrames={REP_SCENES[2].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-04-PresencePenalty"
            component={RepScene04}
            durationInFrames={REP_SCENES[3].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-05-FreqVsPresence"
            component={RepScene05}
            durationInFrames={REP_SCENES[4].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-06-BlogWriterDemo"
            component={RepScene06}
            durationInFrames={REP_SCENES[5].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-07-OverPenaltyWarning"
            component={RepScene07}
            durationInFrames={REP_SCENES[6].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
          <Composition
            id="L12-08-EngineerOutro"
            component={RepScene08}
            durationInFrames={REP_SCENES[7].sceneFrames}
            fps={REP_FPS}
            width={REP_WIDTH}
            height={REP_HEIGHT}
          />
        </Folder>
      </Folder>

      <Folder name="Top-P-Lesson-11">
        <Composition
          id="TopPLesson11Reels"
          component={TopPLesson11Video}
          schema={topPLesson11Schema}
          defaultProps={TOPP_LESSON_11_DEFAULT_PROPS}
          durationInFrames={TOPP_TOTAL_FRAMES}
          fps={TOPP_FPS}
          width={TOPP_WIDTH}
          height={TOPP_HEIGHT}
        />
        <Folder name="Scenes">
          <Composition
            id="L11-01-ChatGptHook"
            component={TopPScene01}
            durationInFrames={TOPP_SCENES[0].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-02-NucleusConcept"
            component={TopPScene02}
            durationInFrames={TOPP_SCENES[1].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-03-TokenProbabilities"
            component={TopPScene03}
            durationInFrames={TOPP_SCENES[2].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-04-CumulativeThreshold"
            component={TopPScene04}
            durationInFrames={TOPP_SCENES[3].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-05-DynamicAndNormalize"
            component={TopPScene05}
            durationInFrames={TOPP_SCENES[4].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-06-TopKVsTopP"
            component={TopPScene06}
            durationInFrames={TOPP_SCENES[5].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-07-TopPSpectrum"
            component={TopPScene07}
            durationInFrames={TOPP_SCENES[6].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-08-EngineerUseCases"
            component={TopPScene08}
            durationInFrames={TOPP_SCENES[7].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
          <Composition
            id="L11-09-OutroQuestion"
            component={TopPScene09}
            durationInFrames={TOPP_SCENES[8].sceneFrames}
            fps={TOPP_FPS}
            width={TOPP_WIDTH}
            height={TOPP_HEIGHT}
          />
        </Folder>
      </Folder>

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
          durationInFrames={SSH_STORY_TOTAL_FRAMES}
          fps={SSH_STORY_FPS}
          width={1080}
          height={1920}
        />
        {SSH_STORY_SCENES.map((sc, i) => (
          <Composition
            key={sc.id}
            id={`SshStoryScene${String(sc.id).padStart(2, "0")}`}
            component={SSH_SCENE_COMPONENTS[i] as React.FC}
            durationInFrames={sc.frames}
            fps={SSH_STORY_FPS}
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
