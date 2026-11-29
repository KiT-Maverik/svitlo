import { defineMarkdown, readMarkdown } from '@svitlo/engine/build';
import { languages } from "#lessonsData/9/c4295601-dd98-54d3-b100-0e9aa70c0609/constants";

export const explanation = defineMarkdown<"explanation", typeof languages>({
  "id": "e806c429-5601-4d33-a000-000000000013",
  "slug": "explanation",
  "type": "markdown",
  "params": {},
  "locale": {
  "value": readMarkdown(import.meta.url, ["en"])
}
});
