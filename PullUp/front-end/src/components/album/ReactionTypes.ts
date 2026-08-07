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