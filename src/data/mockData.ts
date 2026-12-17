import type { Comment, Like, Post, User } from './types'

// Dates are calculated from the moment the app starts, so that the Feed always looks recent.
const startedAt = Date.now()
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const ago = (milliseconds: number) => new Date(startedAt - milliseconds).toISOString()

// `npm run dev:empty` starts the app without posts.
export const isEmpty = import.meta.env.MODE === 'empty'

export const currentUserId = 'u1'

export const users: User[] = [
  {
    id: 'u1',
    name: 'אורי לב',
    bio: 'מנגן קלידים בשני הרכבים ומחפש שלישי. אוהב אורגנים ישנים וכבלים מסודרים.',
    instrument: 'קלידים',
    city: 'גבעתיים',
    avatarUrl: '/avatars/keys.webp',
  },
  {
    id: 'u2',
    name: 'נועה ברקת',
    bio: 'גיטרה בטריו פוסט־פאנק. חזרות בימי שלישי, הופעות מתי שנותנים.',
    instrument: 'גיטרה',
    city: 'תל אביב',
    avatarUrl: '/avatars/guitar.webp',
  },
  {
    id: 'u3',
    name: 'יואב שמש',
    bio: 'מתופף ומורה לתופים. עונה על כל שאלה על כיוון עורות.',
    instrument: 'תופים',
    city: 'רמת גן',
    avatarUrl: '/avatars/drums.webp',
  },
  {
    id: 'u4',
    name: 'להקת קו 480',
    bio: 'רביעיית רוק מחיפה. החומר החדש יוצא בחורף.',
    instrument: 'להקה',
    city: 'חיפה',
    avatarUrl: '/avatars/band.webp',
  },
  {
    // Edge case: no photo.
    id: 'u5',
    name: 'מאיה אלון',
    bio: 'בס ושירה. מקליטה דמואים בסלון, עם השכנים ברקע.',
    instrument: 'בס ושירה',
    city: 'ירושלים',
  },
  {
    // Edge case: a name of at least 40 characters.
    id: 'u6',
    name: 'התזמורת הקיבוצית המאוחדת של עמק יזרעאל והגליל התחתון',
    bio: 'ארבעים נגנים מאחד עשר יישובים. מתאמנים בחדר האוכל הישן.',
    instrument: 'תזמורת',
    city: 'עפולה',
    avatarUrl: '/avatars/violin.webp',
  },
  {
    id: 'u7',
    name: 'דניאל רוזן',
    bio: 'הפקה ומיקס. עובד מהבית, שומע הכול פעמיים גם באוטו.',
    instrument: 'הפקה מוזיקלית',
    city: 'באר שבע',
    avatarUrl: '/avatars/mixer.webp',
  },
  {
    // Edge case: no posts.
    id: 'u8',
    name: 'תמר גל',
    bio: 'חליל צד, חדשה כאן.',
    instrument: 'חליל',
    city: 'כפר סבא',
    avatarUrl: '/avatars/flute.webp',
  },
]

const allPosts: Post[] = [
  {
    // Edge case: at least 6 comments.
    id: 'p1',
    authorId: 'u2',
    content:
      'מחפשים בס לטריו פוסט־פאנק. חזרות בימי שלישי בערב בדרום תל אביב, יש חדר קבוע ותופים במקום. כבר יש שישה שירים והופעה בפברואר.',
    createdAt: ago(20 * MINUTE),
  },
  {
    id: 'p2',
    authorId: 'u3',
    content: 'טיפ שלקח לי עשר שנים ללמוד: מכוונים את הסנר אחרי שהחדר התחמם, לא לפני.',
    createdAt: ago(2 * HOUR),
  },
  {
    id: 'p3',
    authorId: 'u4',
    content:
      'הופעה ראשונה עם החומר החדש: חמישי הבא בחיפה, דלתות ב־21:00. מי שמביא גיטרה עולה איתנו לשיר האחרון.',
    createdAt: ago(1 * DAY),
  },
  {
    // Edge case: no comments.
    id: 'p4',
    authorId: 'u5',
    content:
      'הקלטתי דמו בסלון עם מיקרופון אחד. הבס יושב, השירה רועדת. אשמח לאוזן נוספת לפני שאני שולחת ללהקה.',
    createdAt: ago(2 * DAY),
  },
  {
    // Edge case: Hebrew, English and numbers together.
    id: 'p5',
    authorId: 'u7',
    content:
      'סיימתי מיקס ב־Logic Pro 11: קצב 128 BPM, סולם F# minor, ו־3 dB פחות ב־250 Hz על הגיטרות. פתאום הכול נשמע פתוח. מה אתם עושים עם low mids?',
    createdAt: ago(3 * DAY),
  },
  {
    // Edge case: exactly 500 characters, the longest allowed post.
    id: 'p6',
    authorId: 'u6',
    content:
      'אודישנים לתזמורת נפתחים ביום ראשון. השנה אנחנו מחפשים שני כינורות, ויולה, קונטרבס, אבוב וכלי הקשה. לא צריך תואר, ולא צריך לקרוא תווים מהר. צריך להגיע פעם בשבוע, להקשיב לאחרים, ולא להיבהל כשהמנצחת עוצרת באמצע. החזרות בימי חמישי בשבע בערב, בחדר האוכל הישן. יש חניה, יש תה, ויש הסעה מתחנת הרכבת בעפולה. בקיץ ננגן בשלושה פסטיבלים בצפון, ובסוף השנה נקליט אלבום ראשון עם כל ארבעים הנגנים בחדר אחד. מי שרוצה לבוא רק לשמוע מוזמן גם הוא. הדלת פתוחה, הכיסאות פחות נוחים, והאקוסטיקה מפתיעה לטובה אפילו בלי מגבר.',
    createdAt: ago(4 * DAY),
  },
  {
    // Edge case: line breaks.
    id: 'p7',
    authorId: 'u1',
    content: 'הסט של שישי:\n1. פתיחה על אורגן\n2. השיר המהיר\n3. הבלדה\n4. שוב השיר המהיר, כי ביקשו',
    createdAt: ago(5 * DAY),
  },
  {
    // Edge cases: a long address without spaces, and no likes.
    id: 'p8',
    authorId: 'u2',
    content:
      'ריכזתי את כל חדרי החזרות בגוש דן במקום אחד: https://example.com/rehearsal-rooms/tel-aviv-ramat-gan-givatayim-holon-bat-yam?sort=price&with=drums,bass-amp,pa&open=after-midnight',
    createdAt: ago(6 * DAY),
  },
  {
    id: 'p9',
    authorId: 'u3',
    content: 'נפתח מקום אצלי לתלמיד או תלמידה בימי ראשון. לא צריך ניסיון, צריך סבלנות של השכנים.',
    createdAt: ago(9 * DAY),
  },
  {
    // Edge case: starts with an English word and continues in Hebrew.
    id: 'p10',
    authorId: 'u5',
    content: 'Fender Twin ישן, מזמזם חזק יותר ממני. מישהי יודעת איפה מתקנים מגבר מנורות בירושלים?',
    createdAt: ago(16 * DAY),
  },
]

const allComments: Comment[] = [
  { id: 'c1', postId: 'p1', authorId: 'u5', content: 'אני! כמה רחוק זה מתחנת ההגנה?', createdAt: ago(18 * MINUTE) },
  { id: 'c2', postId: 'p1', authorId: 'u2', content: 'עשר דקות הליכה. יש גם מגבר בס בחדר.', createdAt: ago(16 * MINUTE) },
  { id: 'c3', postId: 'p1', authorId: 'u3', content: 'מי מתופף אצלכם?', createdAt: ago(14 * MINUTE) },
  { id: 'c4', postId: 'p1', authorId: 'u2', content: 'אח שלי. הוא מגיע בזמן, נשבעת.', createdAt: ago(12 * MINUTE) },
  { id: 'c5', postId: 'p1', authorId: 'u4', content: 'אם תחפשו הרכב לחלוק איתו ערב בחיפה, דברו איתנו.', createdAt: ago(9 * MINUTE) },
  { id: 'c6', postId: 'p1', authorId: 'u7', content: 'יש הקלטה של השירים? אשמח לשמוע.', createdAt: ago(5 * MINUTE) },
  { id: 'c7', postId: 'p1', authorId: 'u5', content: 'סגור, אני באה בשלישי.', createdAt: ago(3 * MINUTE) },
  { id: 'c8', postId: 'p2', authorId: 'u7', content: 'וזה נכון גם להקלטות. תודה.', createdAt: ago(100 * MINUTE) },
  { id: 'c9', postId: 'p2', authorId: 'u2', content: 'מעבירה לאח שלי.', createdAt: ago(70 * MINUTE) },
  { id: 'c10', postId: 'p3', authorId: 'u1', content: 'קלידים גם נחשב?', createdAt: ago(20 * HOUR) },
  { id: 'c11', postId: 'p3', authorId: 'u4', content: 'קלידים תמיד נחשב.', createdAt: ago(19 * HOUR) },
  { id: 'c12', postId: 'p5', authorId: 'u3', content: 'אני פשוט מוריד את הגיטרות.', createdAt: ago(2 * DAY) },
  { id: 'c13', postId: 'p6', authorId: 'u8', content: 'אני מגיעה לאודישן!', createdAt: ago(3 * DAY) },
  { id: 'c14', postId: 'p7', authorId: 'u2', content: 'אני הייתי זו שביקשה.', createdAt: ago(4 * DAY) },
  { id: 'c15', postId: 'p9', authorId: 'u6', content: 'ממליצים בחום, לימד שלושה מתופפים שלנו.', createdAt: ago(8 * DAY) },
]

const likersByPost: Record<Post['id'], User['id'][]> = {
  p1: ['u3', 'u4', 'u5', 'u7'],
  p2: ['u1', 'u2', 'u4', 'u5', 'u6', 'u7', 'u8'],
  p3: ['u2', 'u3', 'u7', 'u8', 'u6'],
  p4: ['u2', 'u7'],
  p5: ['u1', 'u3', 'u5'],
  p6: ['u1', 'u4', 'u8'],
  p7: ['u2', 'u3'],
  p8: [],
  p9: ['u6', 'u8'],
  p10: ['u2'],
}

const allLikes: Like[] = allPosts.flatMap((post) =>
  likersByPost[post.id].map((userId) => ({ userId, postId: post.id, createdAt: post.createdAt })),
)

export const posts = isEmpty ? [] : allPosts
export const comments = isEmpty ? [] : allComments
export const likes = isEmpty ? [] : allLikes
