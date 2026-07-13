// TODO: move to src/types/reaction.ts once other pr with `types` dir is merged

export const REACTIONS = {
  heart: '🩷',
  fire: '🔥',
  like: '👍'
} as const;

export type ReactionId = keyof typeof REACTIONS;

export interface Reaction {
  id: ReactionId;
  reactors: Set<string>;
}