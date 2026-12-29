export type TemplateBucket =
  | 'stage1'
  | 'stage2_native'
  | 'stage2_web'
  | 'stage3'
  | 'stage4'
  | 'stage5'
  | 'kw_privacy'
  | 'kw_competitor'
  | 'kw_proxy_geo'
  | 'kw_enterprise'
  | 'enterprise_mode';

export interface TemplateItem {
  id: string;
  bucket: TemplateBucket;
  text: string;
}

export type SegmentTone = 'normal' | 'orange' | 'amber' | 'red' | 'green' | 'muted' | 'code';

export interface RenderedSegment {
  text: string;
  tone: SegmentTone;
}

export interface ToolCallStep {
  id: string;
  toolName: string;
  arg: string;
  result: string;
  blocked?: boolean;
  highlight?: 'red' | 'amber' | 'green' | 'muted';
}

export interface EngineReply {
  templateId: string;
  bucket: TemplateBucket;
  stage: number;
  statusVerb: string;
  thinkingMs: number;
  toolCalls: ToolCallStep[];
  segments: RenderedSegment[];
  plainText: string;
  footerHint?: string;
}
