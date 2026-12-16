/**
 * Non-destructive seeder: appends KET 4 — Test 3 & KET 4 — Test 4
 * (102 individually structured quiz questions with verified answers,
 * Vietnamese explanations, and original PDF WebP page references).
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface StructuredQuestion {
  qNum: string;
  pageNumber: number;
  questionType:
    | "MULTIPLE_CHOICE"
    | "TRUE_FALSE"
    | "FILL_IN_THE_BLANK"
    | "SHORT_ANSWER"
    | "READING_COMPREHENSION"
    | "WRITING";
  gradingMethod: "AUTO" | "HYBRID" | "AI_EVAL";
  promptEn: string;
  promptViHint?: string;
  options?: Array<{ label: string; contentEn: string }>;
  answer?: string;
  acceptedVariants?: string[];
  explanationVi: string;
  conceptSlugs: string[];
}

interface StructuredPart {
  partNumber: number;
  skill: "READING" | "WRITING";
  title: string;
  instructionsEn: string;
  instructionsVi: string;
  passageText?: string;
  pageStart: number;
  pageEnd: number;
  questions: StructuredQuestion[];
}

interface StructuredTest {
  title: string;
  description: string;
  timeLimitMinutes: number;
  orderIndex: number;
  parts: StructuredPart[];
}

const NOTICE_K4_T3 = [
  { label: "A", contentEn: "ROAD CLOSED BECAUSE OF TRAFFIC ACCIDENT" },
  { label: "B", contentEn: "SORRY — CASH ONLY" },
  { label: "C", contentEn: "SHORT STAY CAR PARK — £1.50 up to 2 hours" },
  { label: "D", contentEn: "TWO MEALS FOR THE PRICE OF ONE (Lunchtime special)" },
  { label: "E", contentEn: "PARKING FOR HOTEL GUESTS ONLY" },
  { label: "F", contentEn: "CROSSROADS CAFÉ — Good, cheap food 24 hours a day" },
  { label: "G", contentEn: "All meals HALF-PRICE 5–6 p.m." },
  { label: "H", contentEn: "LAST PETROL STATION BEFORE MOTORWAY" },
];

const NOTICE_K4_T4 = [
  { label: "A", contentEn: "STUDENT LIBRARY — Return books to shelves after use" },
  { label: "B", contentEn: "All flights half price (weekdays only)" },
  { label: "C", contentEn: "THURSDAY 8 PM — MARTIN BANKS WILL READ FROM HIS LATEST BOOK" },
  { label: "D", contentEn: "Only take small bags into the library" },
  { label: "E", contentEn: "LANGUAGE CLUB — English Conversation: 1–2 pm Fridays — Bring sandwiches!" },
  { label: "F", contentEn: "Dictionary found. Phone Simon on 529164 to get it back." },
  { label: "G", contentEn: "CITY AIRPORT — DO NOT LEAVE YOUR LUGGAGE UNATTENDED" },
  { label: "H", contentEn: "CONCERT TICKET OFFICE CLOSED FOR LUNCH — 24-HOUR BOOKING LINE" },
];

const K4T3_PART4_PASSAGE = `ICE-FISHING

If you drive north from Toronto for three hours, you come to Lake Nipissing. In winter, the lake becomes ice, and thousands of Canadian fishermen travel there each weekend. They build little houses of wood on the ice and paint them in bright colours. Then they sit inside to catch the fish that swim under the ice.

Bob Marvisch has come here at this time of year for twenty-five years. 'You need clothes that are light but warm: two pairs of socks and gloves, several thin sweaters and a snowsuit on top. Catching the fish is easy,' he says. 'First you break the ice and make a small round hole in it. Next you take a fishing line and put some bread on it. Then you put the line through the hole and into the water. You pull the line up when the fish eat the bread. They are between ten and twenty centimetres long. Some people like to eat them, but when I have caught three or four fish, I prefer to have some chocolate or other snack! Today I have caught twenty-five! It's a great sport and you can meet some nice people here!'`;

const K4T3_PART5_PASSAGE = `THE HISTORY OF FARMING

Before people started farming, they went to the forest to look (0: for) plants or fruit they could eat. This meant that people (28) _____ moving all the time to find food. But about 12,000 years ago, in the Middle East, people (29) _____ to grow food. These people were the first farmers. Farming made (30) _____ possible for people to stay in (31) _____ place and slowly their villages got bigger.

Some people in the villages became free to do other work, like making clothes, (32) _____ the farmers could grow food for everyone. Unfortunately, farming was difficult when the weather was bad and then some people did not get (33) _____ food to eat.

Today, farmers (34) _____ grow more food and it travels thousands of kilometres from where it (35) _____ grown to our homes.`;

const K4T3_PART7_PASSAGE = `Dear Jeff,

I'm having a good holiday (0: in) Australia. When we arrived two weeks (41) _____, the weather was bad and (42) _____ was cold. Now the weather is better and we go to the beach (43) _____ day.

This week we (44) _____ staying in Sydney, but (45) _____ week we went to the Great Barrier Reef. Because (46) _____ water was so warm, I loved swimming there. The fish were all different (47) _____: red, yellow, purple! Australia (48) _____ very beautiful. We don't want (49) _____ come home!

See you at the end (50) _____ September.
Love, Anna`;

const K4T3_PART8_PASSAGE = `ANGEL THEATRE CENTRE — Saturday, June 22nd & Sunday, June 23rd
• Large Theatre: The Last Man — Saturday 2 p.m., Sunday 1 p.m.
• Small Theatre: Storm — Saturday 5 p.m., Sunday 11 a.m.
Tickets: Adult £10.00 | Students £6.00

NOTE — Dear Sarika,
Do you know my cousin? She has just started at our university. She wants to come to the theatre with us. Both days are fine, but I would like to go in the morning. I've heard that The Last Man is boring so perhaps we should see the other play. Thanks for booking this.`;

const K4T4_PART4_PASSAGE = `CORRYVALE FARM

Corryvale Farm is in the west of England. Stephen and Jenny Blackler keep cows and chickens and sell milk and eggs. But most of their money comes from Jenny's sheep.

She has 50 sheep and each one has enough wool for six sweaters. Every six months, Stephen cuts this wool off the sheep so they won't get too warm. Five years ago, Jenny made some sweaters with the wool and tried to sell them at country markets. But it was summer and the weather was hot so people didn't want to buy sweaters. She then made some socks. Everybody loved them because they were cheap, strong and easy to wash.

That's how Jenny's business started. At first she made the socks at home, but soon she had thousands of customers so she had to send the wool to a factory, where all the socks are now made on machines. There are six colours, five sizes for all ages, and different socks for walkers, sportsmen and skiers. Jenny is busiest at Christmas because Corryvale socks are a favourite present. On the walls of Jenny's office, there are lots of letters from happy customers all over the world.`;

const K4T4_PART5_PASSAGE = `THE GLOBE THEATRE

Visiting the theatre in London 400 years (0: ago) was very different from visiting a modern theatre. The building was round, (28) _____ was no roof, and people got cold and wet (29) _____ the weather was bad. The queen loved (30) _____ to the Globe Theatre, by the River Thames, to see the plays of William Shakespeare. All the actors at that time (31) _____ men. The visitors ate, talked to (32) _____ friends, walked about during the show, and (33) _____ people even threw things at the actors!

Today, it is still possible to visit the Globe Theatre. A new theatre stands in the same place (34) _____ the river. You can enjoy a Shakespeare play there or just learn (35) _____ life in the seventeenth century.`;

const K4T4_PART7_PASSAGE = `From: Greg — To: Anna
Hi Anna,

I'm (0: not) having a very good week!
Yesterday my team had (41) _____ volleyball match, but we lost. The other team played much better (42) _____ we did! Then my friend Jeff, who lives in Australia, telephoned with bad news. He can't come to stay (43) _____ us during the holidays because he's got a summer job. We can't (44) _____ camping together now. And this morning, my sister got (45) _____ late so she rode my bike (46) _____ school. She didn't tell (47) _____ she needed to use (48) _____. I'm really angry with (49) _____!

I hope you have some good news! Write back today (50) _____ you can.
Greg`;

const K4T4_PART8_PASSAGE = `TARTAN TOURS — See Edinburgh with us
• Tours of: Cathedral (10 a.m.) | Castle (2 p.m.)
• Tickets: £5.50 (if you book) | £6.50 (on day)

E-MAIL — From: Janet → To: Sara
Sara,
It's too expensive to go by plane to Edinburgh on Friday, so I've got us train tickets. I've booked the Regent Hotel for two nights because the Ashley Hotel was full. Let's do a morning tour on Saturday — can you book the tickets for this? And we'll do the afternoon tour on Sunday.`;

const KET4_T3_T4: StructuredTest[] = [
  {
    title: "KET 4 — Test 3 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 4 Test 3 chuẩn hóa từ KET-đầy đủ.pdf: 51 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 11,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 11,
        pageEnd: 11,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 11,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You can't leave your car here all day.",
            options: NOTICE_K4_T3,
            answer: "C",
            explanationVi: "Biển C ghi 'SHORT STAY CAR PARK — £1.50 up to 2 hours' (chỉ được đỗ tối đa 2 giờ, không đỗ cả ngày).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 11,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You pay less to eat at this time.",
            options: NOTICE_K4_T3,
            answer: "G",
            explanationVi: "Biển G ghi 'All meals HALF-PRICE 5–6 p.m.' (giảm nửa giá trong khung giờ 5–6 giờ chiều).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 11,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. If you are staying here, you may leave your car in this place.",
            options: NOTICE_K4_T3,
            answer: "E",
            explanationVi: "Biển E ghi 'PARKING FOR HOTEL GUESTS ONLY' (chỗ đỗ xe chỉ dành cho khách ở khách sạn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 11,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. Bring a friend here for lunch and you will pay for only one meal.",
            options: NOTICE_K4_T3,
            answer: "D",
            explanationVi: "Biển D ghi 'TWO MEALS FOR THE PRICE OF ONE' (2 suất ăn tính tiền 1 suất).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 11,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You cannot drive here at the moment.",
            options: NOTICE_K4_T3,
            answer: "A",
            explanationVi: "Biển A ghi 'ROAD CLOSED BECAUSE OF TRAFFIC ACCIDENT' (đường đang đóng do tai nạn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Going Shopping (Questions 6–10)",
        instructionsEn: "Read the sentences about going shopping. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện Susan và Carol đi mua sắm.",
        pageStart: 31,
        pageEnd: 31,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 31,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Her friend Carol _____ she'd like to go too.",
            options: [
              { label: "A", contentEn: "said" },
              { label: "B", contentEn: "told" },
              { label: "C", contentEn: "asked" },
            ],
            answer: "A",
            explanationVi: "Sau chỗ trống là mệnh đề trần thuật trực tiếp (không có tân ngữ chỉ người) → dùng 'said' ('told' phải có tân ngữ như 'told her').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 31,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. At the shopping centre they went up in the _____ to the shops on the second floor.",
            options: [
              { label: "A", contentEn: "street" },
              { label: "B", contentEn: "stairs" },
              { label: "C", contentEn: "lift" },
            ],
            answer: "C",
            explanationVi: "Có giới từ 'in the...' → 'went up in the lift' (đi lên bằng thang máy). Đi cầu thang bộ phải dùng 'up the stairs'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 31,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Susan tried on some shoes but they were the _____ colour.",
            options: [
              { label: "A", contentEn: "bad" },
              { label: "B", contentEn: "wrong" },
              { label: "C", contentEn: "dark" },
            ],
            answer: "B",
            explanationVi: "Collocation: 'the wrong colour' (không đúng màu cô ấy cần).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 31,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. They stopped in a café for a drink and a _____ of cake.",
            options: [
              { label: "A", contentEn: "part" },
              { label: "B", contentEn: "little" },
              { label: "C", contentEn: "piece" },
            ],
            answer: "C",
            explanationVi: "Cụm từ cố định: 'a piece of cake' (một miếng bánh ngọt).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 31,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. The café was _____ but they didn't have to wait a long time.",
            options: [
              { label: "A", contentEn: "fast" },
              { label: "B", contentEn: "busy" },
              { label: "C", contentEn: "late" },
            ],
            answer: "B",
            explanationVi: "Quán cà phê đông khách ('busy') NHƯNG họ không phải đợi lâu.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu đáp tự nhiên nhất (A, B hoặc C).",
        pageStart: 51,
        pageEnd: 51,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 51,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. How did you go to Madrid?",
            options: [
              { label: "A", contentEn: "On Wednesday." },
              { label: "B", contentEn: "By plane." },
              { label: "C", contentEn: "It's expensive." },
            ],
            answer: "B",
            explanationVi: "'How did you go...?' hỏi phương tiện di chuyển → 'By plane.' (Bằng máy bay).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q12",
            pageNumber: 51,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. I really must go now!",
            options: [
              { label: "A", contentEn: "How long is it?" },
              { label: "B", contentEn: "Can't you stay?" },
              { label: "C", contentEn: "What time?" },
            ],
            answer: "B",
            explanationVi: "Khách nói phải về ngay → chủ nhà giữ lại lịch sự: 'Can't you stay?' (Bạn không ở lại thêm chút được à?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 51,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Is Mike still doing his homework?",
            options: [
              { label: "A", contentEn: "Yes, he does." },
              { label: "B", contentEn: "It's ready." },
              { label: "C", contentEn: "Let's ask him." },
            ],
            answer: "C",
            explanationVi: "A sai trợ động từ ('is' ≠ 'does'), B không hợp nghĩa → 'Let's ask him.' (Hãy đi hỏi cậu ấy xem).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 51,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. I can't understand this letter.",
            options: [
              { label: "A", contentEn: "Would you like some help?" },
              { label: "B", contentEn: "Don't you know?" },
              { label: "C", contentEn: "I suppose you can." },
            ],
            answer: "A",
            explanationVi: "Đề nghị giúp đỡ lịch sự khi bạn gặp khó khăn → 'Would you like some help?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 51,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Are you sure the film starts at 10?",
            options: [
              { label: "A", contentEn: "Yes, I am." },
              { label: "B", contentEn: "No, I didn't." },
              { label: "C", contentEn: "Yes, I do." },
            ],
            answer: "A",
            explanationVi: "Câu hỏi bắt đầu bằng 'Are you...?' → câu trả lời ngắn tương ứng là 'Yes, I am.'.",
            conceptSlugs: ["functional-responses"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Ice-Fishing (Questions 21–27)",
        instructionsEn: "Read the article about ice-fishing. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về câu cá trên băng ở Canada và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K4T3_PART4_PASSAGE,
        pageStart: 81,
        pageEnd: 82,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Fishermen only use the houses on Lake Nipissing in winter.",
            answer: "A",
            explanationVi: "Đúng (A): Hồ chỉ đóng băng vào mùa đông nên họ dựng nhà gỗ trên băng để câu cá mùa đông.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. The fishermen sit in boats to catch the fish.",
            answer: "B",
            explanationVi: "Sai (B): Họ ngồi trong những căn nhà gỗ dựng trên mặt băng ('sit inside [little houses of wood]'), không ngồi trên thuyền.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Bob goes to Lake Nipissing every winter.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'Bob Marvisch has come here at this time of year for twenty-five years.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Bob wears old clothes for ice-fishing.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bob chỉ nói cần quần áo nhẹ nhưng ấm ('light but warm'), không nói là đồ cũ hay mới.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. The fish are usually longer than twenty centimetres.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi rõ 'They are between ten and twenty centimetres long' (chỉ từ 10 đến 20 cm, không dài hơn 20 cm).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. When Bob has caught a few fish, he cooks them and eats them.",
            answer: "B",
            explanationVi: "Sai (B): Bob nói 'when I have caught three or four fish, I prefer to have some chocolate or other snack!' (ăn sô-cô-la/đồ ăn nhẹ).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 82,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Bob thinks ice-fishing is a way of making new friends.",
            answer: "A",
            explanationVi: "Đúng (A): Câu cuối Bob nói 'you can meet some nice people here!'.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — The History of Farming (Questions 28–35)",
        instructionsEn: "Read the article about farming. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về lịch sử nghề nông và chọn đáp án đúng (A, B hoặc C).",
        passageText: K4T3_PART5_PASSAGE,
        pageStart: 117,
        pageEnd: 118,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. This meant that people (28) _____ moving all the time to find food.",
            options: [
              { label: "A", contentEn: "was" },
              { label: "B", contentEn: "been" },
              { label: "C", contentEn: "were" },
            ],
            answer: "C",
            explanationVi: "Thì Quá khứ tiếp diễn với chủ ngữ số nhiều 'people' → 'were moving'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q29",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. But about 12,000 years ago, in the Middle East, people (29) _____ to grow food.",
            options: [
              { label: "A", contentEn: "began" },
              { label: "B", contentEn: "begin" },
              { label: "C", contentEn: "begun" },
            ],
            answer: "A",
            explanationVi: "Có mốc thời gian '12,000 years ago' → chia Quá khứ đơn 'began'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q30",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. Farming made (30) _____ possible for people to stay in one place...",
            options: [
              { label: "A", contentEn: "this" },
              { label: "B", contentEn: "it" },
              { label: "C", contentEn: "them" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc tân ngữ giả cố định: 'make it possible for someone to V'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. ...possible for people to stay in (31) _____ place and slowly their villages got bigger.",
            options: [
              { label: "A", contentEn: "one" },
              { label: "B", contentEn: "the" },
              { label: "C", contentEn: "other" },
            ],
            answer: "A",
            explanationVi: "'stay in one place' (định cư tại một nơi, không phải di chuyển liên tục nữa).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q32",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. Some people became free to do other work, (32) _____ the farmers could grow food for everyone.",
            options: [
              { label: "A", contentEn: "but" },
              { label: "B", contentEn: "or" },
              { label: "C", contentEn: "because" },
            ],
            answer: "C",
            explanationVi: "Giải thích nguyên nhân ('BỞI VÌ nông dân có thể trồng đủ lương thực cho mọi người') → 'because'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q33",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...and then some people did not get (33) _____ food to eat.",
            options: [
              { label: "A", contentEn: "enough" },
              { label: "B", contentEn: "all" },
              { label: "C", contentEn: "many" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'enough + danh từ + to V' ('enough food to eat' = đủ thức ăn để ăn).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Today, farmers (34) _____ grow more food...",
            options: [
              { label: "A", contentEn: "need" },
              { label: "B", contentEn: "can" },
              { label: "C", contentEn: "have" },
            ],
            answer: "B",
            explanationVi: "Sau chỗ trống là động từ nguyên mẫu không 'to' ('grow') → chỉ có 'can' ('need' và 'have' phải đi với 'to').",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q35",
            pageNumber: 118,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...from where it (35) _____ grown to our homes.",
            options: [
              { label: "A", contentEn: "be" },
              { label: "B", contentEn: "being" },
              { label: "C", contentEn: "is" },
            ],
            answer: "C",
            explanationVi: "Câu bị động Hiện tại đơn với chủ ngữ 'it' → 'it is grown'.",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Words About Clothes (Questions 36–40)",
        instructionsEn: "Read the descriptions of some words about clothes. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa từ vựng trang phục và điền đúng chính tả.",
        pageStart: 151,
        pageEnd: 151,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 151,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. Some boys and girls have to wear this at school.\nGợi ý: u _ _ _ _ _ _ (7 chữ cái)",
            answer: "uniform",
            explanationVi: "'uniform' (đồng phục) — học sinh mặc ở trường.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 151,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. This is often on a shirt and you can put pens in it.\nGợi ý: p _ _ _ _ _ (6 chữ cái)",
            answer: "pocket",
            explanationVi: "'pocket' (túi áo/túi quần) — dùng để đựng bút hoặc đồ nhỏ.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 151,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. People wear this in the winter when they go outside.\nGợi ý: c _ _ _ (4 chữ cái)",
            answer: "coat",
            explanationVi: "'coat' (áo khoác dày) mặc vào mùa đông.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 151,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. This is the top part of a suit for men and women.\nGợi ý: j _ _ _ _ _ (6 chữ cái)",
            answer: "jacket",
            explanationVi: "'jacket' (áo khoác vest / áo khoác ngoài của bộ đồ comple).",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 151,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. You wear these on your feet, inside your shoes.\nGợi ý: s _ _ _ _ (5 chữ cái, số nhiều)",
            answer: "socks",
            explanationVi: "'socks' (đôi tất/vớ) mang bên trong giày.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Holiday in Australia Letter (Questions 41–50)",
        instructionsEn: "Complete this letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K4T3_PART7_PASSAGE,
        pageStart: 164,
        pageEnd: 164,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. When we arrived two weeks (41) _____, the weather was bad...",
            answer: "ago",
            explanationVi: "'two weeks ago' (hai tuần trước) dùng với Quá khứ đơn 'arrived'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q42",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. ...the weather was bad and (42) _____ was cold.",
            answer: "it",
            explanationVi: "Chủ ngữ giả chỉ thời tiết: 'it was cold' (trời lạnh).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q43",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. Now the weather is better and we go to the beach (43) _____ day.",
            answer: "every",
            acceptedVariants: ["all", "each"],
            explanationVi: "'every day' (mỗi ngày) — hoặc 'all day' (cả ngày) đều phù hợp ngữ cảnh.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q44",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. This week we (44) _____ staying in Sydney...",
            answer: "are",
            explanationVi: "Thì Hiện tại tiếp diễn với chủ ngữ 'we' → 'we are staying'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q45",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. ...but (45) _____ week we went to the Great Barrier Reef.",
            answer: "last",
            explanationVi: "Động từ 'went' ở Quá khứ đơn → 'last week' (tuần trước).",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q46",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. Because (46) _____ water was so warm, I loved swimming there.",
            answer: "the",
            explanationVi: "Nước biển ở Great Barrier Reef đã xác định → dùng mạo từ 'the' ('the water').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q47",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. The fish were all different (47) _____: red, yellow, purple!",
            answer: "colours",
            acceptedVariants: ["colors"],
            explanationVi: "Phía sau liệt kê các màu sắc (red, yellow, purple) → 'different colours'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q48",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. Australia (48) _____ very beautiful.",
            answer: "is",
            explanationVi: "Chủ ngữ số ít 'Australia' + tính từ 'very beautiful' → 'is'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q49",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. We don't want (49) _____ come home!",
            answer: "to",
            explanationVi: "Cấu trúc cố định: 'want to + V' ('don't want to come home').",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q50",
            pageNumber: 164,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. See you at the end (50) _____ September.",
            answer: "of",
            explanationVi: "Cụm cố định: 'at the end of + tháng/năm' (vào cuối tháng 9).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Angel Theatre Centre Notes (Questions 51–55)",
        instructionsEn: "Read the theatre advertisement and the note. Fill in Sarika's notes.",
        instructionsVi: "Đọc lịch diễn nhà hát và lời nhắn để điền ghi chú đặt vé cho Sarika.",
        passageText: K4T3_PART8_PASSAGE,
        pageStart: 185,
        pageEnd: 185,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 185,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. SARIKA'S NOTES — Name of play:",
            answer: "Storm",
            explanationVi: "Bạn nhắn 'The Last Man is boring so perhaps we should see the other play' → vở kịch còn lại là 'Storm'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 185,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. SARIKA'S NOTES — Time:",
            answer: "11 a.m.",
            acceptedVariants: ["11am", "11:00", "11.00 a.m."],
            explanationVi: "Muốn đi buổi sáng ('go in the morning') → suất sáng của Storm là '11 a.m.'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 185,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. SARIKA'S NOTES — Date:",
            answer: "23 June",
            acceptedVariants: ["June 23", "June 23rd", "Sunday 23 June", "Sunday June 23rd"],
            explanationVi: "Suất 11 a.m. của vở Storm diễn vào Chủ Nhật ngày 23 tháng 6 ('Sunday, June 23rd').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 185,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. SARIKA'S NOTES — Number of people:",
            answer: "3",
            acceptedVariants: ["three"],
            explanationVi: "Gồm 3 người: Sarika + người viết thư + em họ ('my cousin wants to come with us').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 185,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. SARIKA'S NOTES — Price per person:",
            answer: "£6.00",
            acceptedVariants: ["£6", "6", "6 pounds"],
            explanationVi: "Cả 3 đều là sinh viên đại học ('started at our university') → giá vé sinh viên '£6.00'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Clothes Shopping Postcard (Question 56)",
        instructionsEn: "Write a postcard to a friend about going shopping for clothes yesterday (25–35 words).",
        instructionsVi: "Viết bưu thiếp 25–35 từ kể về buổi đi mua quần áo hôm qua.",
        pageStart: 207,
        pageEnd: 207,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 207,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "You went shopping for clothes yesterday. Write a postcard to a friend.\nSay:\n• what clothes you bought\n• why you bought them\n• how much they cost.\n\nWrite 25–35 words.",
            promptViHint: "Nêu đủ 3 ý: (1) đã mua quần áo gì, (2) tại sao mua, (3) giá bao nhiêu.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Anna, Yesterday I bought a warm blue jacket and a pair of jeans because it is getting cold for my mountain trip. They cost £65 in total! See you soon, Minh.' (33 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 4 — Test 4 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 4 Test 4 chuẩn hóa từ KET-đầy đủ.pdf: 51 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 12,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 12,
        pageEnd: 12,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 12,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You can listen to a writer here one evening this week.",
            options: NOTICE_K4_T4,
            answer: "C",
            explanationVi: "Biển C ghi 'THURSDAY 8 PM — MARTIN BANKS WILL READ FROM HIS LATEST BOOK' (tác giả đọc sách tối thứ Năm).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 12,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. If you have lost a book, call this number.",
            options: NOTICE_K4_T4,
            answer: "F",
            explanationVi: "Biển F ghi 'Dictionary found. Phone Simon on 529164 to get it back.' (Nhặt được từ điển, gọi số này để nhận lại).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 12,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Always keep your bags with you.",
            options: NOTICE_K4_T4,
            answer: "G",
            explanationVi: "Biển G ghi 'DO NOT LEAVE YOUR LUGGAGE UNATTENDED' (Không để hành lý không có người trông coi).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 12,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. When you have finished reading, put back all the books.",
            options: NOTICE_K4_T4,
            answer: "A",
            explanationVi: "Biển A ghi 'STUDENT LIBRARY — Return books to shelves after use' (Trả sách lại lên kệ sau khi dùng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 12,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You can eat lunch during this meeting.",
            options: NOTICE_K4_T4,
            answer: "E",
            explanationVi: "Biển E ghi 'English Conversation: 1–2 pm Fridays — Bring sandwiches!' (Có thể mang bánh mì ăn trưa).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Going to a Concert (Questions 6–10)",
        instructionsEn: "Read the sentences about going to a concert. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện đi xem hòa nhạc.",
        pageStart: 32,
        pageEnd: 32,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 32,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. I finished my classes at 5 and went home to _____ ready for the concert.",
            options: [
              { label: "A", contentEn: "get" },
              { label: "B", contentEn: "come" },
              { label: "C", contentEn: "put" },
            ],
            answer: "A",
            explanationVi: "Cụm từ cố định: 'get ready for...' (chuẩn bị sẵn sàng cho buổi hòa nhạc).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 32,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. I spent half an hour _____ for the tickets.",
            options: [
              { label: "A", contentEn: "finding" },
              { label: "B", contentEn: "keeping" },
              { label: "C", contentEn: "looking" },
            ],
            answer: "C",
            explanationVi: "Có giới từ 'for' phía sau → 'look for the tickets' (tìm vé). 'find' không đi với 'for'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 32,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. The concert started at 8 and I didn't want to arrive _____ for the first band.",
            options: [
              { label: "A", contentEn: "slowly" },
              { label: "B", contentEn: "late" },
              { label: "C", contentEn: "soon" },
            ],
            answer: "B",
            explanationVi: "'arrive late for...' (đến muộn cho phần diễn của ban nhạc đầu tiên).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 32,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. The music was very _____ so I had to shout to my friends.",
            options: [
              { label: "A", contentEn: "loud" },
              { label: "B", contentEn: "bright" },
              { label: "C", contentEn: "strong" },
            ],
            answer: "A",
            explanationVi: "Âm nhạc rất to ('very loud') nên phải hét lớn khi nói chuyện với bạn.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 32,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. I _____ an excellent time at the concert.",
            options: [
              { label: "A", contentEn: "had" },
              { label: "B", contentEn: "made" },
              { label: "C", contentEn: "did" },
            ],
            answer: "A",
            explanationVi: "Collocation: 'have a good/excellent time' → quá khứ là 'had'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu đáp tự nhiên nhất (A, B hoặc C).",
        pageStart: 52,
        pageEnd: 52,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 52,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. I don't think I can come to the concert.",
            options: [
              { label: "A", contentEn: "What time will you arrive?" },
              { label: "B", contentEn: "Are you sure you can't?" },
              { label: "C", contentEn: "Do you think you can?" },
            ],
            answer: "B",
            explanationVi: "Hỏi lại tiếc nuối khi bạn nói không đi được → 'Are you sure you can't?' (Cậu chắc là không đi được chứ?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 52,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Let's have supper now.",
            options: [
              { label: "A", contentEn: "You aren't eating." },
              { label: "B", contentEn: "There aren't any." },
              { label: "C", contentEn: "Bill isn't here yet." },
            ],
            answer: "C",
            explanationVi: "Lý do chưa nên ăn tối ngay bây giờ → 'Bill isn't here yet.' (Bill vẫn chưa về tới nơi).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 52,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Have you shut the windows?",
            options: [
              { label: "A", contentEn: "I'll just check." },
              { label: "B", contentEn: "You don't remember." },
              { label: "C", contentEn: "It isn't open." },
            ],
            answer: "A",
            explanationVi: "Đáp lại 'Bạn đóng cửa sổ chưa?' một cách tự nhiên → 'I'll just check.' (Để tôi ra kiểm tra ngay).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 52,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. My street is too noisy.",
            options: [
              { label: "A", contentEn: "That's a pity!" },
              { label: "B", contentEn: "Do you like it?" },
              { label: "C", contentEn: "Be careful!" },
            ],
            answer: "A",
            explanationVi: "Chia sẻ sự cảm thông khi bạn phàn nàn đường phố quá ồn → 'That's a pity!' (Thật đáng tiếc!).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 52,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Can I speak to John, please?",
            options: [
              { label: "A", contentEn: "Speaking." },
              { label: "B", contentEn: "It doesn't matter." },
              { label: "C", contentEn: "How are you?" },
            ],
            answer: "A",
            explanationVi: "Trong hội thoại điện thoại, nếu chính John đang nghe máy, cách đáp chuẩn là 'Speaking.' (Chính tôi đang nghe đây).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Corryvale Farm (Questions 21–27)",
        instructionsEn: "Read the article about Corryvale Farm. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về trang trại Corryvale và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K4T4_PART4_PASSAGE,
        pageStart: 83,
        pageEnd: 84,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Jenny only gets wool from her sheep once a year.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'Every six months, Stephen cuts this wool off the sheep' (mỗi 6 tháng 1 lần = 2 lần/năm).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. It took Jenny a long time to make the sweaters.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài không hề nói việc đan áo len tốn bao lâu.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Jenny couldn't sell the sweaters because it was the wrong time of year.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'it was summer and the weather was hot so people didn't want to buy sweaters.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Jenny decided that socks were easier to make than sweaters.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói tất dễ giặt ('easy to wash'), không so sánh tất dễ đan hơn áo len.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Corryvale socks are still made on the farm.",
            answer: "B",
            explanationVi: "Sai (B): Hiện nay tất được làm bằng máy ở nhà máy ('send the wool to a factory, where all the socks are now made on machines').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. You can't buy Corryvale socks for children.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi rõ 'five sizes for all ages' (có đủ cỡ cho mọi lứa tuổi).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 84,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. People from many different countries buy Corryvale socks.",
            answer: "A",
            explanationVi: "Đúng (A): Câu cuối ghi 'lots of letters from happy customers all over the world.'",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — The Globe Theatre (Questions 28–35)",
        instructionsEn: "Read the article about the Globe Theatre. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về nhà hát Globe thời Shakespeare và chọn đáp án đúng (A, B hoặc C).",
        passageText: K4T4_PART5_PASSAGE,
        pageStart: 119,
        pageEnd: 120,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. The building was round, (28) _____ was no roof...",
            options: [
              { label: "A", contentEn: "there" },
              { label: "B", contentEn: "here" },
              { label: "C", contentEn: "it" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'there was no roof' (không có mái che).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q29",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. ...and people got cold and wet (29) _____ the weather was bad.",
            options: [
              { label: "A", contentEn: "that" },
              { label: "B", contentEn: "when" },
              { label: "C", contentEn: "so" },
            ],
            answer: "B",
            explanationVi: "'when the weather was bad' (khi thời tiết xấu).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. The queen loved (30) _____ to the Globe Theatre...",
            options: [
              { label: "A", contentEn: "go" },
              { label: "B", contentEn: "going" },
              { label: "C", contentEn: "went" },
            ],
            answer: "B",
            explanationVi: "Sau động từ 'love' dùng V-ing → 'loved going'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q31",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. All the actors at that time (31) _____ men.",
            options: [
              { label: "A", contentEn: "were" },
              { label: "B", contentEn: "was" },
              { label: "C", contentEn: "are" },
            ],
            answer: "A",
            explanationVi: "Quá khứ đơn ('at that time') với chủ ngữ số nhiều 'All the actors' → 'were'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q32",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. The visitors ate, talked to (32) _____ friends...",
            options: [
              { label: "A", contentEn: "those" },
              { label: "B", contentEn: "his" },
              { label: "C", contentEn: "their" },
            ],
            answer: "C",
            explanationVi: "Chủ ngữ số nhiều 'The visitors' → tính từ sở hữu 'their friends'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...and (33) _____ people even threw things at the actors!",
            options: [
              { label: "A", contentEn: "any" },
              { label: "B", contentEn: "every" },
              { label: "C", contentEn: "some" },
            ],
            answer: "C",
            explanationVi: "Câu khẳng định với danh từ số nhiều 'people' → 'some people' (một số người).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. A new theatre stands in the same place (34) _____ the river.",
            options: [
              { label: "A", contentEn: "next" },
              { label: "B", contentEn: "near" },
              { label: "C", contentEn: "at" },
            ],
            answer: "B",
            explanationVi: "'near the river' (gần dòng sông). 'next' bắt buộc phải có 'to'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q35",
            pageNumber: 120,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...or just learn (35) _____ life in the seventeenth century.",
            options: [
              { label: "A", contentEn: "to" },
              { label: "B", contentEn: "for" },
              { label: "C", contentEn: "about" },
            ],
            answer: "C",
            explanationVi: "Cụm động từ: 'learn about something' (tìm hiểu về cuộc sống thế kỷ 17).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Things in the Countryside (Questions 36–40)",
        instructionsEn: "Read the descriptions of some things you can see in the countryside.",
        instructionsVi: "Đọc định nghĩa các từ vựng vùng nông thôn và điền đúng chính tả.",
        pageStart: 152,
        pageEnd: 152,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 152,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. People live in this place but it is not as big as a town.\nGợi ý: v _ _ _ _ _ _ (7 chữ cái)",
            answer: "village",
            explanationVi: "'village' (ngôi làng) — nhỏ hơn thị trấn ('town').",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 152,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. It may be quite dark here because there are so many trees.\nGợi ý: f _ _ _ _ _ (6 chữ cái)",
            answer: "forest",
            explanationVi: "'forest' (khu rừng) — có rất nhiều cây cối.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 152,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. You can walk up and down these and they are smaller than mountains.\nGợi ý: h _ _ _ _ (5 chữ cái, số nhiều)",
            answer: "hills",
            explanationVi: "'hills' (những ngọn đồi) — nhỏ hơn núi ('mountains').",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 152,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. There are thousands of different kinds of these and flies are one example.\nGợi ý: i _ _ _ _ _ _ (7 chữ cái, số nhiều)",
            answer: "insects",
            explanationVi: "'insects' (côn trùng) — ruồi là một ví dụ.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 152,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. If there's a river, you'll need to walk over this to cross it.\nGợi ý: b _ _ _ _ _ (6 chữ cái)",
            answer: "bridge",
            explanationVi: "'bridge' (cây cầu) — dùng để đi qua sông.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Email from Greg (Questions 41–50)",
        instructionsEn: "Complete the email from Greg to Anna. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K4T4_PART7_PASSAGE,
        pageStart: 165,
        pageEnd: 165,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. Yesterday my team had (41) _____ volleyball match, but we lost.",
            answer: "a",
            explanationVi: "Trước danh từ đếm được số ít 'volleyball match' dùng mạo từ 'a'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q42",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. The other team played much better (42) _____ we did!",
            answer: "than",
            explanationVi: "So sánh hơn: 'better than' (tốt hơn chúng tôi).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q43",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. He can't come to stay (43) _____ us during the holidays...",
            answer: "with",
            explanationVi: "'stay with us' (ở lại nhà chúng tôi).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q44",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. We can't (44) _____ camping together now.",
            answer: "go",
            explanationVi: "Cụm động từ cố định: 'go camping' (đi cắm trại).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q45",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. And this morning, my sister got (45) _____ late...",
            answer: "up",
            explanationVi: "'get up late' (thức dậy muộn → quá khứ: 'got up late').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q46",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. ...so she rode my bike (46) _____ school.",
            answer: "to",
            explanationVi: "Hướng di chuyển tới trường: 'rode my bike to school'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q47",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. She didn't tell (47) _____ she needed to use it.",
            answer: "me",
            explanationVi: "Tân ngữ chỉ Greg (người viết email) → 'tell me'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q48",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. She didn't tell me she needed to use (48) _____.",
            answer: "it",
            explanationVi: "Đại từ tân ngữ thay cho 'my bike' → 'it'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q49",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. I'm really angry with (49) _____!",
            answer: "her",
            explanationVi: "Tân ngữ chỉ chị/em gái ('my sister') sau giới từ 'with' → 'her'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q50",
            pageNumber: 165,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. Write back today (50) _____ you can.",
            answer: "if",
            explanationVi: "'Write back today if you can' (Viết lại cho mình hôm nay nếu cậu có thể).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Edinburgh Trip Notes (Questions 51–55)",
        instructionsEn: "Read the Tartan Tours advertisement and Janet's email. Fill in Sara's notes.",
        instructionsVi: "Đọc quảng cáo tour Edinburgh và email của Janet để điền ghi chú cho Sara.",
        passageText: K4T4_PART8_PASSAGE,
        pageStart: 186,
        pageEnd: 186,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 186,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. SARA'S NOTES — Friday: Travel by:",
            answer: "train",
            explanationVi: "Janet viết: 'too expensive to go by plane... so I've got us train tickets.'",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 186,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. SARA'S NOTES — Friday: Name of hotel:",
            answer: "Regent Hotel",
            acceptedVariants: ["Regent", "the Regent Hotel"],
            explanationVi: "Ashley Hotel đã hết phòng nên Janet đặt 'Regent Hotel'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 186,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. SARA'S NOTES — Saturday: Tour of the:",
            answer: "Cathedral",
            explanationVi: "Thứ Bảy đi tour buổi sáng ('morning tour') → lịch 10 a.m. là 'Cathedral'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 186,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. SARA'S NOTES — Saturday: One ticket costs:",
            answer: "£5.50",
            acceptedVariants: ["5.50"],
            explanationVi: "Janet nhờ Sara đặt vé trước ('can you book the tickets') → giá đặt trước là '£5.50'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 186,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. SARA'S NOTES — Sunday: Tour of the:",
            answer: "Castle",
            explanationVi: "Chủ Nhật đi tour buổi chiều ('afternoon tour') → lịch 2 p.m. là 'Castle'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Tennis Note to Sarah (Question 56)",
        instructionsEn: "Write a note to Sarah answering her three questions about playing tennis this evening (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của Sarah về buổi chơi tennis tối nay.",
        pageStart: 208,
        pageEnd: 208,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 208,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this note from your friend, Sarah:\n\n\"Yes, I would like to play tennis this evening. What time shall we meet at your house? How are we going to get to the sports centre? What do I need to wear?\"\n\nWrite a note to Sarah and answer her questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) mấy giờ gặp ở nhà bạn, (2) đi tới trung tâm thể thao bằng gì, (3) cần mặc đồ gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Sarah, Let's meet at my house at 6 p.m. We can walk to the sports centre because it's very close. Please wear comfortable shorts, a T-shirt and trainers. See you soon, Minh.' (34 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
];

async function main() {
  const sourceDoc = await prisma.sourceDocument.findFirst({ where: { isSampleData: false } });
  if (!sourceDoc) throw new Error("Chưa có SourceDocument.");

  const [pages, concepts] = await Promise.all([
    prisma.pdfPage.findMany({ where: { documentId: sourceDoc.id } }),
    prisma.learningConcept.findMany(),
  ]);
  const pageIdByNum = new Map(pages.map((p) => [p.pageNumber, p.id]));
  const conceptIdBySlug = new Map(concepts.map((c) => [c.slug, c.id]));

  let addedExams = 0;
  let addedQuestions = 0;

  for (const testSpec of KET4_T3_T4) {
    const exists = await prisma.exam.findFirst({ where: { title: testSpec.title } });
    if (exists) {
      console.log(`Đã tồn tại: ${testSpec.title} — bỏ qua.`);
      continue;
    }

    const exam = await prisma.exam.create({
      data: {
        sourceDocumentId: sourceDoc.id,
        title: testSpec.title,
        description: testSpec.description,
        level: "A2_KET",
        timeLimitMinutes: testSpec.timeLimitMinutes,
        orderIndex: testSpec.orderIndex,
        isSampleData: false,
      },
    });
    addedExams++;

    for (let pIdx = 0; pIdx < testSpec.parts.length; pIdx++) {
      const partSpec = testSpec.parts[pIdx];
      const examPart = await prisma.examPart.create({
        data: {
          examId: exam.id,
          partNumber: partSpec.partNumber,
          skill: partSpec.skill,
          title: partSpec.title,
          instructionsEn: partSpec.instructionsEn,
          instructionsVi: partSpec.instructionsVi,
          passageText: partSpec.passageText ?? null,
          pageStart: partSpec.pageStart,
          pageEnd: partSpec.pageEnd,
          orderIndex: pIdx + 1,
        },
      });

      for (let qIdx = 0; qIdx < partSpec.questions.length; qIdx++) {
        const qSpec = partSpec.questions[qIdx];
        const pageStr = String(qSpec.pageNumber).padStart(3, "0");

        const question = await prisma.question.create({
          data: {
            examPartId: examPart.id,
            sourceDocumentId: sourceDoc.id,
            pdfPageId: pageIdByNum.get(qSpec.pageNumber) ?? null,
            sourcePageNumber: qSpec.pageNumber,
            questionNumber: qSpec.qNum,
            questionType: qSpec.questionType,
            promptEn: qSpec.promptEn,
            promptViHint: qSpec.promptViHint ?? partSpec.instructionsVi,
            mediaPath: `storage/pages/page_${pageStr}.webp`,
            gradingMethod: qSpec.gradingMethod,
            explanationVi: qSpec.explanationVi,
            confidenceScore: 1.0,
            reviewStatus: "APPROVED",
            isOfficialAnswer: Boolean(qSpec.answer),
            contentOrigin: "VERIFIED_CONTENT",
            isSampleData: false,
            orderIndex: qIdx + 1,
          },
        });
        addedQuestions++;

        if (qSpec.options && qSpec.options.length > 0) {
          await prisma.answerOption.createMany({
            data: qSpec.options.map((opt, oi) => ({
              questionId: question.id,
              label: opt.label,
              contentEn: opt.contentEn,
              orderIndex: oi,
            })),
          });
        }

        if (qSpec.answer) {
          await prisma.correctAnswer.create({
            data: {
              questionId: question.id,
              answerText: qSpec.answer,
              acceptedVariantsJson: qSpec.acceptedVariants
                ? JSON.stringify(qSpec.acceptedVariants)
                : null,
              isOfficial: true,
              sourceNote: `Cambridge ${testSpec.title} — ${qSpec.qNum}`,
            },
          });
        }

        const cIds = qSpec.conceptSlugs
          .map((slug) => conceptIdBySlug.get(slug))
          .filter((id): id is string => Boolean(id));
        if (cIds.length > 0) {
          await prisma.questionConcept.createMany({
            data: cIds.map((conceptId) => ({
              questionId: question.id,
              conceptId,
            })),
          });
        }
      }
    }
  }

  const totalExams = await prisma.exam.count({ where: { isSampleData: false } });
  const totalQuestions = await prisma.question.count({ where: { isSampleData: false } });
  console.log(
    `HOÀN TẤT! Đã thêm ${addedExams} Test (${addedQuestions} câu). Tổng hiện có: ${totalExams} Tests · ${totalQuestions} câu hỏi chuẩn hóa!`
  );
}

main()
  .catch((err) => {
    console.error("Seed KET 4 T3-T4 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
