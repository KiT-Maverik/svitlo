import { placeLesson } from '@svitlo/engine/build';
import type { CourseLessonBoundPatch } from '@svitlo/engine/build';
import { howLightMoves } from "#lessonsData/c/d3048d21-8690-5255-b62c-984c69ac272c/index";
import { practice } from "./sections/practice";
import { exhibitionNotes } from "./sections/exhibitionNotes";

export const shadowPractice = placeLesson(howLightMoves, {"params": {"sections": {"allowSkipping": false}}, "children": ["theory", "practice", "quiz", "exhibitionNotes"] as ["theory", "practice", "quiz", "exhibitionNotes"], practice, exhibitionNotes} satisfies CourseLessonBoundPatch<typeof howLightMoves, { "exhibitionNotes": typeof exhibitionNotes }>);

/*
 * TODO (BLOCKER): Implement, test and verify this entire Course-owned Lesson placement override and its resources; delete this temporary specification only after the whole override is complete.
 *
 * Course Lesson placement override rationale:
 *
 * Disable section skipping, adapt the existing practice Section and its Text task, and add a Course-owned exhibitionNotes Section covering Text, Markdown, Code, Image, Video, YouTube, Audio, Subtitles, Scene, Carousel and Checkpoint with nested children. The canonical Lesson identity, Skills, Quiz requirement and banks remain unchanged. This fixture tests both existing-item and newly materialized nested override source without editing the standalone Lesson.
 *
 * exhibitionNotes.source (content e6073d92-4b8c-4c6f-8920-6ab25ca94711) production.purpose:
 * Exercise all 11 ContentBlock kinds in one new Course-owned Section, including nested Carousel slides and Checkpoint answer content. All unavailable media/Scenes remain explicit production tasks; the canonical Lesson stays unchanged.
 *
 * exhibitionNotes.source.config.shadowAudio (audio e6073d92-4b8c-4c6f-8920-6ab25ca94718) production.purpose:
 * Exercise Audio with pending recording.
 *
 * exhibitionNotes.source.config.shadowCarousel (carousel e6073d92-4b8c-4c6f-8920-6ab25ca9471b) production.purpose:
 * Exercise Carousel with Image and Scene slides.
 *
 * exhibitionNotes.source.config.shadowCarousel.config.interactiveSlide (scene e6073d92-4b8c-4c6f-8920-6ab25ca9471d) production.purpose:
 * Exercise the Scene materializer.
 *
 * exhibitionNotes.source.config.shadowCarousel.config.lampSlide (image e6073d92-4b8c-4c6f-8920-6ab25ca9471c) production.purpose:
 * Exercise the Image materializer.
 *
 * exhibitionNotes.source.config.shadowCheckpoint (checkpoint e6073d92-4b8c-4c6f-8920-6ab25ca9471e) production.purpose:
 * Exercise Checkpoint with a Text question and a Text/Image answer.
 *
 * exhibitionNotes.source.config.shadowCheckpoint.config.firstObservation (checkpointItem e6073d92-4b8c-4c6f-8920-6ab25ca9471f) production.purpose:
 * Check an unscored qualitative understanding of the light-shadow relation.
 *
 * exhibitionNotes.source.config.shadowCheckpoint.config.firstObservation.config.answer.config.answerDiagram (image e6073d92-4b8c-4c6f-8920-6ab25ca94724) production.purpose:
 * Exercise the Image materializer.
 *
 * exhibitionNotes.source.config.shadowCheckpoint.config.firstObservation.config.answer.config.explanation (text e6073d92-4b8c-4c6f-8920-6ab25ca94722) production.purpose:
 * Give readable Checkpoint answer feedback.
 *
 * exhibitionNotes.source.config.shadowCheckpoint.config.firstObservation.config.question (text e6073d92-4b8c-4c6f-8920-6ab25ca94720) production.purpose:
 * Pose a reflective Checkpoint question.
 *
 * exhibitionNotes.source.config.shadowCode (code e6073d92-4b8c-4c6f-8920-6ab25ca94714) production.purpose:
 * Exercise Code with authored invariant codeAsText.
 *
 * exhibitionNotes.source.config.shadowDiagram (image e6073d92-4b8c-4c6f-8920-6ab25ca94715) production.purpose:
 * Exercise the Image materializer.
 *
 * exhibitionNotes.source.config.shadowMarkdown (markdown e6073d92-4b8c-4c6f-8920-6ab25ca94713) production.purpose:
 * Exercise the Markdown ContentBlock.
 *
 * exhibitionNotes.source.config.shadowScene (scene e6073d92-4b8c-4c6f-8920-6ab25ca9471a) production.purpose:
 * Exercise the Scene materializer.
 *
 * exhibitionNotes.source.config.shadowSubtitles (subtitles e6073d92-4b8c-4c6f-8920-6ab25ca94719) production.purpose:
 * Exercise Subtitles with a pending caption asset.
 *
 * exhibitionNotes.source.config.shadowVideo (video e6073d92-4b8c-4c6f-8920-6ab25ca94716) production.purpose:
 * Exercise Video without pretending media exists.
 *
 * exhibitionNotes.source.config.shadowYoutube (youtube e6073d92-4b8c-4c6f-8920-6ab25ca94717) production.purpose:
 * Exercise YouTube without fabricating a link.
 */
