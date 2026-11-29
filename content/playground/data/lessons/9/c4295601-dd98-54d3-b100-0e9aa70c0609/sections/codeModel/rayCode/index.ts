import { defineCode, readCodeSource } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const rayCode = defineCode<"rayCode", typeof languages>({
  "id": "e806c429-5601-4d33-a000-00000000000d",
  "slug": "rayCode",
  "type": "code",
  "params": {
  "language": "typescript",
  "codeAsText": readCodeSource(import.meta.url, "ts")
},
  "locale": {
  "title": {
  "en": "Simplified direct-light model"
}
}
});
