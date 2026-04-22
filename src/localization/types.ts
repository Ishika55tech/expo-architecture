import type { TranslationSchema } from "@/localization/resources";

type PrevDepth = [never, 0, 1, 2, 3, 4, 5];

type Join<K, P> = K extends string ? (P extends string ? `${K}.${P}` : never) : never;

type NestedKeys<T, Depth extends number = 5> = [Depth] extends [never]
  ? never
  : {
      [Key in keyof T & string]: T[Key] extends string
        ? Key
        : Key | Join<Key, NestedKeys<T[Key], PrevDepth[Depth]>>;
    }[keyof T & string];

export type TranslationKey = NestedKeys<TranslationSchema>;

export type TranslationParams = Record<string, string | number>;
