// All the text of the interface. What users wrote is data, and is shown in the language they wrote it in.

const en = {
  languageName: 'English',
  mainNavigation: 'Main navigation',
  feed: 'Feed',
  myProfile: 'My profile',
  more: 'More',
  appearance: 'Appearance',
  light: 'Light',
  dark: 'Dark',
  language: 'Language',
  musicians: 'Musicians on Jam',

  newPost: 'New post',
  publish: 'Publish',
  postIsEmpty: 'You can’t publish an empty post.',
  postIsTooLong: (length: number, max: number) =>
    `The post is too long: ${length} characters, and the maximum is ${max}.`,
  noPosts: 'No posts here yet. You can write the first one.',

  likes: (count: number) => (count === 1 ? '1 like' : `${count} likes`),
  comments: (count: number) => (count === 1 ? '1 comment' : `${count} comments`),
  posts: (count: number) => (count === 1 ? '1 post' : `${count} posts`),
  readMore: 'Read more',

  backToFeed: 'Back to the Feed',
  postBy: 'Post by',
  commentsTitle: 'Comments',
  noComments: 'No comments yet.',
  noPostsOnProfile: 'No posts on this profile yet.',
  pageNotFound: 'Page not found',

  now: 'Now',
  minutesAgo: (count: number) => (count === 1 ? '1 minute ago' : `${count} minutes ago`),
  hoursAgo: (count: number) => (count === 1 ? '1 hour ago' : `${count} hours ago`),
  daysAgo: (count: number) => (count === 1 ? '1 day ago' : `${count} days ago`),
}

type Texts = typeof en

const he: Texts = {
  languageName: 'עברית',
  mainNavigation: 'ניווט ראשי',
  feed: 'פיד',
  myProfile: 'הפרופיל שלי',
  more: 'עוד',
  appearance: 'מראה',
  light: 'בהיר',
  dark: 'כהה',
  language: 'שפה',
  musicians: 'מוזיקאים ב־Jam',

  newPost: 'פוסט חדש',
  publish: 'פרסום',
  postIsEmpty: 'אי אפשר לפרסם פוסט ריק.',
  postIsTooLong: (length, max) => `הפוסט ארוך מדי: ${length} תווים, והמקסימום הוא ${max}.`,
  noPosts: 'עדיין אין כאן פוסטים. אפשר להיות הראשונים.',

  likes: (count) => (count === 1 ? 'לייק אחד' : `${count} לייקים`),
  comments: (count) => (count === 1 ? 'תגובה אחת' : `${count} תגובות`),
  posts: (count) => (count === 1 ? 'פוסט אחד' : `${count} פוסטים`),
  readMore: 'המשך קריאה',

  backToFeed: 'חזרה לפיד',
  postBy: 'פוסט של',
  commentsTitle: 'תגובות',
  noComments: 'אין תגובות עדיין.',
  noPostsOnProfile: 'עדיין אין פוסטים בפרופיל הזה.',
  pageNotFound: 'העמוד לא נמצא',

  now: 'עכשיו',
  minutesAgo: (count) => ago(count, 'דקה', 'שתי דקות', 'דקות'),
  hoursAgo: (count) => ago(count, 'שעה', 'שעתיים', 'שעות'),
  daysAgo: (count) => ago(count, 'יום', 'יומיים', 'ימים'),
}

export const texts = { en, he }

// Intl.RelativeTimeFormat is not used, because in Hebrew it returns text such as "לפני שעתיים (2)".
function ago(count: number, one: string, two: string, many: string): string {
  if (count === 1) return `לפני ${one}`
  if (count === 2) return `לפני ${two}`
  return `לפני ${count} ${many}`
}
