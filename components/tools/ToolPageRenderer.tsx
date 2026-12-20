import React from 'react';
import { ToolSlug } from '@/lib/config/site';
import { Language } from '@/lib/i18n/languages';
import { ToolPageShell } from './ToolPageShell';
import { HeartSymbolsTool } from './HeartSymbolsTool';
import { EmojiExplorerTool } from './EmojiExplorerTool';
import { AestheticSymbolsTool } from './AestheticSymbolsTool';
import { FancyTextTool } from './FancyTextTool';
import { GamingNicknamesTool } from './GamingNicknamesTool';
import { KaomojiTool } from './KaomojiTool';
import { InvisibleTextTool } from './InvisibleTextTool';
import { ArrowsSignsTool } from './ArrowsSignsTool';
import { UnicodeSymbolsTool } from './UnicodeSymbolsTool';
import { InstagramBioMakerTool } from './InstagramBioMakerTool';
import { DiscordNameTool } from './DiscordNameTool';
import { RobloxNicknameTool } from './RobloxNicknameTool';
import { CarSpeedTestTool } from './CarSpeedTestTool';
import { KeyboardSymbolsTool } from './KeyboardSymbolsTool';
import { CaseConverterTool } from './CaseConverterTool';
import { GreetingCardTool } from './GreetingCardTool';
import { SpeakerCleanerTool } from './SpeakerCleanerTool';
import { AiPrivacyScrubberTool } from './AiPrivacyScrubberTool';
import { DiscordTimestampTool } from './DiscordTimestampTool';
import { LinkedinXFormatterTool } from './LinkedinXFormatterTool';
import { EmailSignatureTool } from './EmailSignatureTool';
import { MicWebcamTesterTool } from './MicWebcamTesterTool';
import { DeadPixelTestTool } from './DeadPixelTestTool';
import { KeyboardTesterTool } from './KeyboardTesterTool';
import { WordPuzzleGamesTool } from './WordPuzzleGamesTool';
import { ColoringStudio } from './coloring/ColoringStudio';
import { ColoringTemplatesSeoBlock } from './coloring/ColoringTemplatesSeoBlock';
import { WorksheetStudio } from './worksheet/WorksheetStudio';
import { WorksheetSeoBlock } from './worksheet/WorksheetSeoBlock';
import { DragonNameTool, WarriorsNameTool, HorseNameTool } from './NameGeneratorsSuite';
import {
  RandomStateTool,
  RandomObjectTool,
  RandomPokemonTool,
  RandomBirthdayTool,
  RandomCelebrityTool,
} from './RandomPickersSuite';
import { HeightComparisonTool } from './HeightComparisonTool';
import { BoldTextGeneratorTool } from './BoldTextGeneratorTool';

interface ToolPageRendererProps {
  slug: ToolSlug;
  lang: Language;
  useLangPrefix?: boolean;
}

export function ToolPageRenderer({
  slug,
  lang,
  useLangPrefix = false,
}: ToolPageRendererProps) {
  const renderTool = () => {
    switch (slug) {
      case 'heart-symbols':
        return <HeartSymbolsTool lang={lang} />;
      case 'emojis':
        return <EmojiExplorerTool lang={lang} />;
      case 'aesthetic-symbols':
        return <AestheticSymbolsTool lang={lang} />;
      case 'keyboard-symbols':
        return <KeyboardSymbolsTool lang={lang} />;
      case 'fancy-text':
        return <FancyTextTool lang={lang} />;
      case 'case-converter':
        return <CaseConverterTool lang={lang} />;
      case 'gaming-nicknames':
        return <GamingNicknamesTool lang={lang} />;
      case 'kaomoji':
        return <KaomojiTool lang={lang} />;
      case 'invisible-text':
        return <InvisibleTextTool lang={lang} />;
      case 'arrows-signs':
        return <ArrowsSignsTool lang={lang} />;
      case 'unicode-symbols':
        return <UnicodeSymbolsTool lang={lang} />;
      case 'instagram-bio-maker':
        return <InstagramBioMakerTool lang={lang} />;
      case 'greeting-card-maker':
        return <GreetingCardTool lang={lang} />;
      case 'discord-name-generator':
        return <DiscordNameTool lang={lang} />;
      case 'roblox-nickname-generator':
        return <RobloxNicknameTool lang={lang} />;
      case 'car-speed-test':
        return <CarSpeedTestTool />;
      case 'speaker-cleaner':
        return <SpeakerCleanerTool lang={lang} />;
      case 'ai-privacy-scrubber':
        return <AiPrivacyScrubberTool lang={lang} />;
      case 'discord-timestamp-generator':
        return <DiscordTimestampTool />;
      case 'linkedin-x-formatter':
        return <LinkedinXFormatterTool />;
      case 'email-signature-generator':
        return <EmailSignatureTool />;
      case 'mic-webcam-tester':
        return <MicWebcamTesterTool />;
      case 'dead-pixel-screen-test':
        return <DeadPixelTestTool />;
      case 'keyboard-tester':
        return <KeyboardTesterTool />;
      case 'word-puzzle-games':
        return <WordPuzzleGamesTool lang={lang} />;
      case 'digital-coloring-book':
        return (
          <>
            <ColoringStudio lang={lang} />
            <ColoringTemplatesSeoBlock />
          </>
        );
      case 'teacher-worksheet-maker':
        return (
          <>
            <WorksheetStudio lang={lang} />
            <WorksheetSeoBlock />
          </>
        );
      case 'dragon-name-generator':
        return <DragonNameTool />;
      case 'random-state-generator':
        return <RandomStateTool />;
      case 'warriors-name-generator':
        return <WarriorsNameTool />;
      case 'random-object-generator':
        return <RandomObjectTool />;
      case 'random-pokemon-generator':
        return <RandomPokemonTool />;
      case 'random-birthday-generator':
        return <RandomBirthdayTool />;
      case 'random-celebrity-generator':
        return <RandomCelebrityTool />;
      case 'horse-name-generator':
        return <HorseNameTool />;
      case 'height-comparison':
        return <HeightComparisonTool lang={lang} />;
      case 'bold-text-generator':
        return <BoldTextGeneratorTool lang={lang} />;
    }
  };

  return (
    <ToolPageShell slug={slug} lang={lang} useLangPrefix={useLangPrefix}>
      {renderTool()}
    </ToolPageShell>
  );
}
