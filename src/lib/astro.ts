import type { ZodiacSign, ZodiacProfile, AstroMatchClientResult, RecommendedStone, DestinyFocus, FingerGuidance, SacredPractice } from '@/types'

// ── Zodiac Database ──────────────────────────────────────────
export const ZODIAC_DATA: ZodiacProfile[] = [
  {
    sign: 'ราศีเมษ', element: 'ไฟ', ruling_planet: 'ดาวอังคาร',
    lucky_stones: ['ทับทิม', 'การ์เนต', 'เพชร'],
    lucky_colors: ['แดง', 'ทอง', 'ส้ม'], lucky_numbers: [1, 9],
    personality: 'กล้าหาญ มีภาวะผู้นำ ชอบความท้าทาย',
    strengths: ['ความกล้า', 'พลังงาน', 'ความมุ่งมั่น'],
    gem_benefit: 'ทับทิมเสริมพลังอำนาจและความกล้าหาญ ดึงดูดโชคลาภและความสำเร็จ',
  },
  {
    sign: 'ราศีพฤษภ', element: 'ดิน', ruling_planet: 'ดาวศุกร์',
    lucky_stones: ['มรกต', 'โรสควอตซ์', 'บุษราคัม'],
    lucky_colors: ['เขียว', 'ชมพู', 'ครีม'], lucky_numbers: [2, 6],
    personality: 'มั่นคง อดทน รักความงาม ซื่อสัตย์',
    strengths: ['ความมั่นคง', 'ความอดทน', 'รสนิยมดี'],
    gem_benefit: 'มรกตเสริมความมั่งคั่งและความรัก ดึงดูดพลังงานบวกและความสมบูรณ์',
  },
  {
    sign: 'ราศีเมถุน', element: 'ลม', ruling_planet: 'ดาวพุธ',
    lucky_stones: ['มรกต', 'ซิทริน', 'มุก'],
    lucky_colors: ['เหลือง', 'เขียวอ่อน', 'เงิน'], lucky_numbers: [3, 5],
    personality: 'ฉลาด พูดเก่ง ปรับตัวได้ดี คิดเร็ว',
    strengths: ['สติปัญญา', 'การสื่อสาร', 'ความยืดหยุ่น'],
    gem_benefit: 'ซิทรินเสริมความคิดสร้างสรรค์และการสื่อสาร ดึงดูดโอกาสใหม่',
  },
  {
    sign: 'ราศีกรกฎ', element: 'น้ำ', ruling_planet: 'ดวงจันทร์',
    lucky_stones: ['มุก', 'มูนสโตน', 'ไพลิน'],
    lucky_colors: ['ขาว', 'เงิน', 'น้ำเงินอ่อน'], lucky_numbers: [2, 7],
    personality: 'อ่อนโยน ใส่ใจผู้อื่น รักครอบครัว สัญชาตญาณดี',
    strengths: ['ความเมตตา', 'สัญชาตญาณ', 'ความรัก'],
    gem_benefit: 'มุกเสริมพลังงานแห่งความรักและครอบครัว เพิ่มความอ่อนโยนและเสน่ห์',
  },
  {
    sign: 'ราศีสิงห์', element: 'ไฟ', ruling_planet: 'ดวงอาทิตย์',
    lucky_stones: ['บุษราคัม', 'เพชร', 'ทับทิม'],
    lucky_colors: ['ทอง', 'ส้ม', 'เหลือง'], lucky_numbers: [1, 4],
    personality: 'มั่นใจ ใจกว้าง ชอบเป็นศูนย์กลาง มีเสน่ห์',
    strengths: ['ความมั่นใจ', 'ความเป็นผู้นำ', 'ความเอื้อเฟื้อ'],
    gem_benefit: 'บุษราคัมเสริมอำนาจและชื่อเสียง ดึงดูดความสำเร็จและการยอมรับ',
  },
  {
    sign: 'ราศีกันย์', element: 'ดิน', ruling_planet: 'ดาวพุธ',
    lucky_stones: ['มรกต', 'ไพลิน', 'มุก'],
    lucky_colors: ['เขียว', 'น้ำตาล', 'ครีม'], lucky_numbers: [5, 6],
    personality: 'ละเอียด วิเคราะห์เก่ง ขยัน ใส่ใจสุขภาพ',
    strengths: ['ความละเอียด', 'การวิเคราะห์', 'ความรับผิดชอบ'],
    gem_benefit: 'มรกตเสริมสุขภาพและความคิดวิเคราะห์ ดึงดูดพลังงานสมดุล',
  },
  {
    sign: 'ราศีตุลย์', element: 'ลม', ruling_planet: 'ดาวศุกร์',
    lucky_stones: ['โอปอล', 'โรสควอตซ์', 'ไพลิน'],
    lucky_colors: ['ชมพู', 'ฟ้าอ่อน', 'ขาว'], lucky_numbers: [6, 9],
    personality: 'ชอบความสมดุล รักความงาม มีความยุติธรรม เข้าสังคมเก่ง',
    strengths: ['ความสมดุล', 'ความงาม', 'การทูต'],
    gem_benefit: 'โอปอลเสริมความสัมพันธ์และความรัก ดึงดูดความสงบและความสุข',
  },
  {
    sign: 'ราศีพิจิก', element: 'น้ำ', ruling_planet: 'ดาวอังคาร / พลูโต',
    lucky_stones: ['ทับทิม', 'ออนิกซ์ดำ', 'การ์เนต'],
    lucky_colors: ['แดงเข้ม', 'ดำ', 'เลือดหมู'], lucky_numbers: [8, 9],
    personality: 'เข้มแข็ง ลึกซึ้ง มีพลังแฝง เด็ดเดี่ยว',
    strengths: ['ความเข้มแข็ง', 'การเปลี่ยนแปลง', 'อำนาจ'],
    gem_benefit: 'ทับทิมเสริมพลังและอำนาจ ปกป้องจากพลังงานลบและเสริมความกล้า',
  },
  {
    sign: 'ราศีธนู', element: 'ไฟ', ruling_planet: 'ดาวพฤหัส',
    lucky_stones: ['ลาพิสลาซูลี', 'บุษราคัม', 'เทอร์คอยส์'],
    lucky_colors: ['น้ำเงิน', 'ม่วง', 'ทอง'], lucky_numbers: [3, 9],
    personality: 'ผจญภัย มองโลกกว้าง ชอบอิสระ มีปรัชญา',
    strengths: ['ความกล้าหาญ', 'ภูมิปัญญา', 'โชคลาภ'],
    gem_benefit: 'บุษราคัมเสริมโชคลาภและภูมิปัญญา ดึงดูดโอกาสและการขยายตัว',
  },
  {
    sign: 'ราศีมกร', element: 'ดิน', ruling_planet: 'ดาวเสาร์',
    lucky_stones: ['เพชร', 'ออนิกซ์ดำ', 'การ์เนต'],
    lucky_colors: ['ดำ', 'เทา', 'น้ำตาลเข้ม'], lucky_numbers: [4, 8],
    personality: 'อดทน มุ่งมั่น มีวินัย รักความสำเร็จ',
    strengths: ['ความมั่นคง', 'ความอดทน', 'ความสำเร็จ'],
    gem_benefit: 'เพชรเสริมความแข็งแกร่งและความสำเร็จ ดึงดูดความมั่งคั่งระยะยาว',
  },
  {
    sign: 'ราศีกุมภ์', element: 'ลม', ruling_planet: 'ดาวยูเรนัส',
    lucky_stones: ['อเมทิสต์', 'ลาพิสลาซูลี', 'ไพลิน'],
    lucky_colors: ['น้ำเงิน', 'ม่วง', 'ฟ้า'], lucky_numbers: [4, 7],
    personality: 'ความคิดก้าวหน้า สร้างสรรค์ มีอุดมการณ์ ชอบความแปลกใหม่',
    strengths: ['ความคิดสร้างสรรค์', 'สัญชาตญาณ', 'นวัตกรรม'],
    gem_benefit: 'อเมทิสต์เสริมสัญชาตญาณและความคิดสร้างสรรค์ เปิดจิตวิญญาณ',
  },
  {
    sign: 'ราศีมีน', element: 'น้ำ', ruling_planet: 'ดาวเนปจูน',
    lucky_stones: ['อความารีน', 'ไพลิน', 'มุก'],
    lucky_colors: ['ฟ้าทะเล', 'เขียวทะเล', 'ขาว'], lucky_numbers: [3, 7],
    personality: 'อ่อนโยน ฝันหวาน มีจิตวิญญาณ เห็นอกเห็นใจ',
    strengths: ['ความเมตตา', 'จิตวิญญาณ', 'ความรัก'],
    gem_benefit: 'อความารีนเสริมความสงบและจิตวิญญาณ ดึงดูดพลังงานบริสุทธิ์',
  },
]

// ── Zodiac Calculator ────────────────────────────────────────
export function getZodiacFromBirthdate(birthdate: Date): ZodiacProfile {
  const month = birthdate.getMonth() + 1
  const day = birthdate.getDate()

  const boundaries: [string, number, number][] = [
    ['ราศีมกร',  12, 22], ['ราศีกุมภ์',  1, 20],
    ['ราศีมีน',   2, 19], ['ราศีเมษ',    3, 21],
    ['ราศีพฤษภ', 4, 20],  ['ราศีเมถุน',  5, 21],
    ['ราศีกรกฎ', 6, 21],  ['ราศีสิงห์',  7, 23],
    ['ราศีกันย์', 8, 23], ['ราศีตุลย์',  9, 23],
    ['ราศีพิจิก', 10, 23],['ราศีธนู',   11, 22],
  ]

  for (let i = 0; i < boundaries.length; i++) {
    const [sign, startMonth, startDay] = boundaries[i]
    const [, nextMonth, nextDay] = boundaries[(i + 1) % boundaries.length]

    if (
      (month === startMonth && day >= startDay) ||
      (month === nextMonth && day < nextDay)
    ) {
      return ZODIAC_DATA.find(z => z.sign === sign) || ZODIAC_DATA[0]
    }
  }

  return ZODIAC_DATA[9] // ราศีมกร default
}

import { Diamond, Heart, Droplets, Droplet, Sparkles, Star, Sun, Moon, CloudLightning, Circle } from 'lucide-react'

// ── Gem Recommendations ──────────────────────────────────────
const GEM_DETAILS: Record<string, { emoji: any; power: 1 | 2 | 3 }> = {
  'เพชร':        { emoji: Diamond, power: 3 },
  'ทับทิม':      { emoji: Heart, power: 3 },
  'ไพลิน':       { emoji: Droplet, power: 3 },
  'มรกต':        { emoji: Sparkles, power: 3 },
  'บุษราคัม':    { emoji: Sun, power: 2 },
  'อเมทิสต์':   { emoji: Star, power: 2 },
  'มุก':         { emoji: Circle, power: 2 },
  'โรสควอตซ์':  { emoji: Heart, power: 2 },
  'ซิทริน':      { emoji: Sun, power: 1 },
  'การ์เนต':     { emoji: Circle, power: 2 },
  'ออนิกซ์ดำ':  { emoji: CloudLightning, power: 2 },
  'อความารีน':  { emoji: Droplets, power: 2 },
  'ลาพิสลาซูลี': { emoji: Droplet, power: 2 },
  'มูนสโตน':    { emoji: Moon, power: 1 },
  'โอปอล':      { emoji: Sparkles, power: 2 },
  'เทอร์คอยส์': { emoji: Droplet, power: 1 },
}

export function buildAstroMatchResult(
  birthdate: Date,
  purpose: DestinyFocus,
  birthTime: string = 'unknown',
  gender: string = 'unspecified'
): AstroMatchClientResult {
  const zodiac = getZodiacFromBirthdate(birthdate)

  // 1. Calculate Yin / Yang Dynamics
  const isYangElement = zodiac.element === 'ไฟ' || zodiac.element === 'ลม'
  const isYangTime = birthTime === 'morning' || birthTime === 'afternoon'
  
  let yinYangType: 'Yin (พลังงานหยั่งรู้ สงบ อ่อนโยน)' | 'Yang (พลังงานสร้างสรรค์ ขับเคลื่อน มุ่งมั่น)'
  let yinYangDesc: string

  if (isYangElement) {
    if (isYangTime) {
      yinYangType = 'Yang (พลังงานสร้างสรรค์ ขับเคลื่อน มุ่งมั่น)'
      yinYangDesc = 'คุณมีพลังงานการขับเคลื่อนที่ทรงพลังและชัดเจนดั่งแสงตะวัน มีจิตใจมุ่งมั่น เด็ดเดี่ยว และเปี่ยมด้วยความคิดสร้างสรรค์ที่พร้อมเปลี่ยนเป็นความจริง'
    } else {
      yinYangType = 'Yang (พลังงานสร้างสรรค์ ขับเคลื่อน มุ่งมั่น)'
      yinYangDesc = 'ภายนอกคุณดูเด็ดเดี่ยวและมีความเป็นผู้นำสูง แต่ลึกๆ ภายในมีความนุ่มนวลและอ่อนโยนปะปนอยู่ เป็นความสมดุลระหว่างเจตจำนงและการรับฟัง'
    }
  } else {
    if (isYangTime) {
      yinYangType = 'Yin (พลังงานหยั่งรู้ สงบ อ่อนโยน)'
      yinYangDesc = 'คุณมีกระแสพลังงานที่สงบและลึกซึ้งดั่งมหาสมุทร มีสัญชาตญาณและการหยั่งรู้ที่เฉียบคม สามารถปรับตัวและนำพาความร่มเย็นมาสู่ผู้คนรอบข้างได้เป็นอย่างดี'
    } else {
      yinYangType = 'Yin (พลังงานหยั่งรู้ สงบ อ่อนโยน)'
      yinYangDesc = 'ดวงชะตาของคุณโอบล้อมด้วยพลังงานหยินที่บริสุทธิ์ มีหัวใจที่ละเอียดอ่อน มีความรักความเมตตาเป็นแรงขับเคลื่อนหลัก และต้องการความสงบสง่างามภายในเป็นเครื่องยึดเหนี่ยว'
    }
  }

  // 2. Simulate 5-Dimension Life Energy Levels
  // Base levels based on Zodiac element
  let baseEnergy = {
    love: 70,
    spiritual: 65,
    money: 60,
    power: 55,
    peace: 65
  }

  if (zodiac.element === 'ไฟ') {
    baseEnergy.power += 20; baseEnergy.money += 10; baseEnergy.peace -= 10
  } else if (zodiac.element === 'น้ำ') {
    baseEnergy.love += 15; baseEnergy.spiritual += 15; baseEnergy.money -= 5
  } else if (zodiac.element === 'ลม') {
    baseEnergy.spiritual += 10; baseEnergy.love += 10; baseEnergy.power -= 5
  } else if (zodiac.element === 'ดิน') {
    baseEnergy.money += 20; baseEnergy.peace += 10; baseEnergy.love -= 5
  }

  // Adjust based on Destiny Focus (Purpose)
  switch (purpose) {
    case 'money':
      baseEnergy.money = Math.min(baseEnergy.money + 25, 98)
      baseEnergy.power = Math.min(baseEnergy.power + 10, 95)
      break
    case 'love':
      baseEnergy.love = Math.min(baseEnergy.love + 25, 98)
      baseEnergy.peace = Math.min(baseEnergy.peace + 10, 95)
      break
    case 'health':
      baseEnergy.peace = Math.min(baseEnergy.peace + 20, 95)
      baseEnergy.love = Math.min(baseEnergy.love + 10, 90)
      break
    case 'career':
      baseEnergy.power = Math.min(baseEnergy.power + 15, 95)
      baseEnergy.money = Math.min(baseEnergy.money + 15, 95)
      break
    case 'power':
      baseEnergy.power = Math.min(baseEnergy.power + 25, 98)
      baseEnergy.money = Math.min(baseEnergy.money + 10, 90)
      break
    case 'inner-peace':
      baseEnergy.peace = Math.min(baseEnergy.peace + 25, 98)
      baseEnergy.spiritual = Math.min(baseEnergy.spiritual + 15, 98)
      break
    case 'confidence':
      baseEnergy.power = Math.min(baseEnergy.power + 20, 95)
      baseEnergy.love = Math.min(baseEnergy.love + 15, 90)
      break
    case 'communication':
      baseEnergy.love = Math.min(baseEnergy.love + 15, 90)
      baseEnergy.money = Math.min(baseEnergy.money + 15, 90)
      break
    case 'spiritual':
      baseEnergy.spiritual = Math.min(baseEnergy.spiritual + 28, 99)
      baseEnergy.peace = Math.min(baseEnergy.peace + 15, 95)
      break
  }

  const life_energy_levels = [
    { label: 'พลังงานความรักและการเชื่อมสัมพันธ์ (Love Resonance)', value: baseEnergy.love },
    { label: 'พลังงานจิตวิญญาณและการหยั่งรู้ (Spiritual Intelligence)', value: baseEnergy.spiritual },
    { label: 'พลังงานความมั่งคั่งและการดึงดูด (Wealth Attraction)', value: baseEnergy.money },
    { label: 'พลังความเป็นผู้นำและบารมี (Leadership Aura)', value: baseEnergy.power },
    { label: 'พลังความสงบและการฟื้นฟูใจ (Inner Serenity)', value: baseEnergy.peace },
  ]

  // 3. Soul Resonance Deep Needs
  const soulResonanceMap: Record<DestinyFocus, { deep_need: string; description: string }> = {
    money: {
      deep_need: 'ความมั่งคั่งอย่างมั่นคงและความปลอดภัยในชีวิต',
      description: 'ลึกที่สุดในจิตวิญญาณของคุณกำลังมองหารากฐานที่แข็งแกร่ง เพื่อที่จะสามารถสร้างสรรค์สิ่งดีๆ ให้ตนเองและคนที่รักได้อย่างเป็นอิสระ ปราศจากความกังวล'
    },
    love: {
      deep_need: 'ความสัมพันธ์ที่บริสุทธิ์และพื้นที่ปลอดภัยของหัวใจ',
      description: 'คุณกำลังต้องการการเชื่อมต่อที่แท้จริงและปราศจากเงื่อนไข พื้นที่ที่โอบอุ้มให้คุณกล้าที่จะอ่อนโยน เผยตัวตนจริง และได้รับการยอมรับอย่างจริงใจ'
    },
    health: {
      deep_need: 'การฟื้นฟูพลังชีวิตและความสมดุลทางธรรมชาติ',
      description: 'ร่างกายและจิตใจของคุณกำลังส่งสัญญาณเพื่อขอเวลาในการหยุดพัก การล้างพลังงานลบสะสม และกลับคืนสู่ความมีชีวิตชีวาที่สมบูรณ์อีกครั้ง'
    },
    career: {
      deep_need: 'การเติบโตของศักยภาพและการทำตามพันธกิจชีวิต',
      description: 'คุณปรารถนาที่จะเห็นผลลัพธ์ของความตั้งใจของคุณงอกเงย ไม่ใช่แค่การทำงาน แต่เป็นการใช้ความสามารถของคุณเพื่อสร้างการเปลี่ยนแปลงที่มีความหมาย'
    },
    power: {
      deep_need: 'เกียรติยศ การยอมรับ และการปกป้องคุ้มครองบริวาร',
      description: 'ลึกๆ คุณมีจิตวิญญาณแห่งผู้นำที่พร้อมจะปกป้องดูแลผู้อื่น คุณปรารถนาบารมีที่เป็นธรรมและพลังอำนาจในการชี้แนะแนวทางที่ถูกต้อง'
    },
    'inner-peace': {
      deep_need: 'ความสงบเงียบท่ามกลางความวุ่นวายภายนอก',
      description: 'หัวใจของคุณต้องการปลดปล่อยภาระทางความคิด การปล่อยวางความคาดหวังของผู้อื่น และการกลับคืนสู่ความนิ่งสงบอันเป็นอมตะภายใน'
    },
    confidence: {
      deep_need: 'การมองเห็นคุณค่าที่แท้จริงและการฉายออร่าของตนเอง',
      description: 'คุณกำลังต้องการปลุกยักษ์ใหญ่ที่หลับใหลอยู่ภายใน ปลดปล่อยความกลัวที่จะถูกตัดสิน เพื่อที่จะได้ก้าวออกไปแสดงตนและเปล่งประกายอย่างสง่างาม'
    },
    communication: {
      deep_need: 'ความเข้าใจอย่างลึกซึ้งและการใช้วาจาสรรค์สร้าง',
      description: 'คุณปรารถนาที่จะสื่อสารออกไปจากหัวใจอย่างมีน้ำหนักและเปี่ยมด้วยเสน่ห์ เพื่อสร้างความเข้าใจที่ถูกต้อง สะสางความเข้าใจผิด และดึงดูดผู้คน'
    },
    spiritual: {
      deep_need: 'การตระหนักรู้และการเชื่อมโยงกับปัญญาสูงสุด',
      description: 'จิตวิญญาณของคุณพร้อมแล้วสำหรับการก้าวข้ามสิ่งลวงตาภายนอก คุณปรารถนาที่จะเข้าใจบทเรียนชีวิต และเข้าถึงคลื่นความถี่แห่ง Divine Wisdom'
    }
  }

  const soul_resonance = soulResonanceMap[purpose]

  // 4. Finger Energy System Rules
  const fingerRules: Record<DestinyFocus, FingerGuidance> = {
    money: {
      finger: 'นิ้วชี้ หรือ นิ้วนาง',
      hand: 'ข้างขวา',
      energy: 'ความมั่นใจและการดึงดูดโอกาส',
      description: 'สวมใส่เพื่อช่วยในการกำหนดเป้าหมายที่ชัดเจน กระตุ้นการดึงดูดความมั่งคั่ง และเปิดโอกาสทางการเงินใหม่ๆ ให้เข้ามาในชีวิต'
    },
    love: {
      finger: 'นิ้วนาง',
      hand: 'ข้างซ้าย',
      energy: 'การเปิดพลังงานหัวใจและความเมตตา',
      description: 'นิ้วนางซ้ายเชื่อมต่อโดยตรงกับคลื่นความถี่ของหัวใจ ช่วยเปิดกว้างรับพลังแห่งความรักอันบริสุทธิ์ และรักษาสมดุลทางอารมณ์'
    },
    health: {
      finger: 'นิ้วก้อย',
      hand: 'ข้างซ้าย',
      energy: 'การไหลเวียนของพลังชีวิตและอารมณ์',
      description: 'ช่วยปรับสภาพจิตใจที่อ่อนล้า ปรับสมดุลธาตุน้ำในร่างกาย และผ่อนคลายความเครียดสะสมให้ไหลเวียนออกไปอย่างเป็นธรรมชาติ'
    },
    career: {
      finger: 'นิ้วชี้',
      hand: 'ข้างขวา',
      energy: 'วิสัยทัศน์ ความเชื่อมั่น และการนำทาง',
      description: 'กระตุ้นพลังอำนาจในการจัดการ การตัดสินใจที่เฉียบคม และการมองเห็นลู่ทางในการพัฒนาการทำงานอย่างเป็นระบบ'
    },
    power: {
      finger: 'นิ้วกลาง',
      hand: 'ข้างขวา',
      energy: 'อำนาจ ความเป็นผู้นำ และความมั่นคงเชิงบารมี',
      description: 'นิ้วกลางคือตัวแทนของความสมดุลและการควบคุม สวมขวาเพื่อสร้าง Aura แห่งความน่าเคารพและปกป้องจากอิทธิพลลบภายนอก'
    },
    'inner-peace': {
      finger: 'นิ้วกลาง',
      hand: 'ข้างซ้าย',
      energy: 'ความนิ่งสงบและการรักษาสมดุลภายใน',
      description: 'ช่วยสยบความฟุ้งซ่าน ยึดเหนี่ยวจิตใจให้อยู่กับปัจจุบันขณะ และสร้างพื้นที่ปลอดภัยส่วนตัวในทุกสถานการณ์'
    },
    confidence: {
      finger: 'นิ้วชี้',
      hand: 'ข้างซ้าย',
      energy: 'การเคารพตนเองและดึงดูดความโดดเด่น',
      description: 'ปลุกความกล้าหาญในการเป็นตัวเอง ลบเลือนความสงสัยในความสามารถ และเพิ่มความสง่างามในการปรากฏตัว'
    },
    communication: {
      finger: 'นิ้วก้อย',
      hand: 'ข้างขวา',
      energy: 'วาจาศักดิ์สิทธิ์และการเจรจาต่อรอง',
      description: 'ช่วยส่งเสริมการพูดที่มีน้ำเสียงน่าฟัง การเจรจาทางธุรกิจที่ราบรื่น และการผูกมิตรกับผู้คนได้อย่างง่ายดาย'
    },
    spiritual: {
      finger: 'นิ้วชี้',
      hand: 'ข้างซ้าย',
      energy: 'สัญชาตญาณ (Intuition) และ Divine Connection',
      description: 'นิ้วชี้ซ้ายเปิดรับคลื่นพลังงานจากฟากฟ้าและสิ่งศักดิ์สิทธิ์ ช่วยเสริมสร้างการเห็นแจ้งภายใน และความเข้าใจในบทเรียนชีวิต'
    }
  }

  const finger_guidance = fingerRules[purpose]

  // 5. Sacred Practice
  const sacred_practice: SacredPractice = {
    thought: 'หลีกเลี่ยงการนำตนเองไปเปรียบเทียบกับใคร ไม่อิจฉาริษยาผู้อื่น และมีความยินดีกตัญญูกับสิ่งที่มีในชีวิตในทุกเช้า',
    speech: 'พูดแต่คำที่มีพลังงานบวก สร้างสรรค์ ปลอบประโลม หลีกเลี่ยงวาจาที่ส่อเสียดหรือทำร้ายจิตใจผู้อื่นรวมถึงตัวเอง',
    action: 'ซื่อสัตย์กับตนเอง รักษาสัญญา มีความกตัญญูรู้คุณต่อผู้มีพระคุณ และแบ่งปันพลังงานแห่งเมตตาแก่ผู้คนรอบข้างอย่างเหมาะสม',
    ritual: 'วางอัญมณีของคุณไว้ใต้แสงจันทร์เต็มดวงเพื่อล้างพลังงานตกค้าง หรือใช้คลื่นเสียง Frequency 528Hz ในการฟื้นฟูแรงสั่นสะเทือนบริสุทธิ์ของหิน'
  }

  // 6. Gemstone Logic (Always emphasize Diamond / White Sapphire as core, then select complementary stones)
  const masterStones: Record<DestinyFocus, string[]> = {
    money: ['เพชร (White Diamond)', 'ซิทริน', 'บุษราคัม'],
    love: ['เพชรสีชมพู (Pink Diamond)', 'โรสควอตซ์', 'มูนสโตน'],
    health: ['อความารีน', 'มรกต', 'มุก'],
    career: ['เพชร (White Diamond)', 'ไพลิน', 'บุษราคัม'],
    power: ['เพชรสีดำ (Black Diamond)', 'ทับทิม', 'การ์เนต'],
    'inner-peace': ['เพชร (White Diamond)', 'มูนสโตน', 'อเมทิสต์'],
    confidence: ['เพชร (White Diamond)', 'ทับทิม', 'ซิทริน'],
    communication: ['ไพลิน', 'มุก', 'เทอร์คอยส์'],
    spiritual: ['เพชร (White Diamond)', 'มูนสโตน', 'ลาพิสลาซูลี']
  }

  const selectedStonesList = masterStones[purpose] || zodiac.lucky_stones

  const recommended_stones: RecommendedStone[] = selectedStonesList.map((stoneName, i) => {
    // Look up in global dictionary
    const simpleName = stoneName.includes('เพชร') ? 'เพชร' : stoneName
    const details = GEM_DETAILS[simpleName] || { emoji: Sparkles, power: 1 as const }
    
    // Custom benefit messages per goal
    let benefitMessage = zodiac.strengths[i] || zodiac.strengths[0]
    if (i === 0) {
      benefitMessage = `เชื่อมต่อ Divine Aura และชำระล้างพลังงานลบภายในใจเพื่อให้พร้อมรับสิ่งดีๆ`
    } else if (i === 1) {
      benefitMessage = `กระตุ้นคลื่นพลังงานเฉพาะของ${zodiac.sign} เพื่อหนุนนำเป้าหมายที่คุณกำหนด`
    } else {
      benefitMessage = `ปรับธาตุ${zodiac.element}ให้เกิดความสมดุลอย่างถาวรและป้องกันสิ่งขัดขวาง`
    }

    return {
      name: stoneName,
      emoji: details.emoji,
      benefit: benefitMessage,
      reason: `อัญมณีธาตุ${zodiac.element} เสริมส่งพลังดวงดาวและธาตุอย่างเป็นระบบ`,
      power_level: details.power,
    }
  })

  // 7. Master personalized message (Step 1-2 Soul Reflection & Destiny Insight wrapper)
  const purposeMessages: Record<DestinyFocus, string> = {
    money: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — ในช่วงเวลานี้พลังดาว${zodiac.ruling_planet}กำลังเหนี่ยวนำให้เกิดกระแสแห่งการสร้างความมั่นคงในฐานะชีวิต การเสริมทัพด้วย ${selectedStonesList[0]} ร่วมกับการมีเจตนาความมั่นใจ จะช่วยให้ขีดความสามารถในการมองเห็นช่องทางขยับขยายขึ้นสู่จุดที่มั่งคั่งกว่าเดิม`,
    love: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — คลื่นหัวใจของคุณกำลังต้องการพื้นที่แห่งความสงบและการเปิดใจ พลังแห่งดวงจันทร์และดาว${zodiac.ruling_planet}เปิดโอกาสให้คุณดึงดูดกัลยาณมิตรหรือความสัมพันธ์ที่พึ่งพาอาศัยกันได้อย่างงดงามโดยไม่ลดทอนคุณค่าในตัวเอง`,
    health: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — ชีวิตภายนอกที่รีบเร่งอาจส่งผลให้ธาตุ${zodiac.element}ในตัวแปรปรวน อารมณ์เหนื่อยล้าสะสม พลังแห่ง ${selectedStonesList[0]} จะเข้าช่วยโอบอุ้มชำระล้างความกังวลและฟื้นบำรุงกายใจให้มีชีวิตชีวาอีกครั้ง`,
    career: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — พลังขับเคลื่อนงานของคุณกำลังทวีพละกำลังสูงขึ้นภายใต้อิทธิพลดาว${zodiac.ruling_planet} หากคุณมุ่งมั่นที่จะแสดงออกถึงศักยภาพที่ซ่อนเร้น อัญมณี ${selectedStonesList[0]} จะช่วยหนุนนำวิสัยทัศน์และการจัดสัดส่วนพลังชีวิตให้ทะยานไปข้างหน้าอย่างไร้อุปสรรค`,
    power: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — บารมีและความน่าเชื่อถือเป็นกุญแจสำคัญของคุณในการดูแลบริวารและกิจการ การผสานพลังกับ ${selectedStonesList[0]} จะช่วยขัดเกลา Aura แห่งความเป็นผู้นำที่สุขุม น่าเกรงขาม ทว่าแฝงด้วยความเมตตาอันล้ำลึก`,
    'inner-peace': `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — ท่ามกลางเสียงรบกวนรอบด้านในโลกใบใหญ่ จิตวิญญาณของคุณกำลังร้องขอความเงียบสงบและการทบทวนตนเอง พลังของ ${selectedStonesList[0]} จะทำหน้าที่เป็นเกราะป้องกันความวุ่นวาย นำทางคุณกลับสู่ "วิหารแห่งความสงบ" ภายในใจ`,
    confidence: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — บางครั้งความกลัวในจิตใจและคำติติงของคนรอบข้างทำให้คุณปิดบังแสงสว่างของตัวเอง การเลือก ${selectedStonesList[0]} สวมใส่ที่นิ้วชี้ซ้ายจะกระตุ้นคลื่นพลังกระปรี้กระเปร่า ให้คุณรัก เคารพ และกล้าเดินหน้าเผยศักยภาพที่แท้จริง`,
    communication: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — ถ้อยคำและการเจรจาของคุณคือสะพานเชื่อมโยงโอกาสล้ำค่า อัญมณีแห่งธาตุพลังงานชิ้นนี้จะช่วยเพิ่มเสน่ห์ในการปฏิสัมพันธ์ การพูดที่น่าเชื่องามสง่า และการเจรจาต่อรองประสบความสำเร็จด้วยดีเสมอ`,
    spiritual: `สำหรับชาว${zodiac.sign} ผู้ครองธาตุ${zodiac.element} — คุณคือจิตวิญญาณที่มีความรู้สึกและสัญชาตญาณที่ว่องไวเป็นพิเศษ การเชื่อมต่อกับ ${selectedStonesList[0]} จะช่วยเปิดและชำระจักระส่วนบน เปิดประตูสู่ภูมิปัญญาและสร้างความเข้าใจที่ลึกซึ้งในเป้าหมายสูงสุดแห่งการเดินทางชีวิตนี้`
  }

  const personal_message = purposeMessages[purpose]

  return {
    zodiac,
    recommended_stones,
    personal_message,
    yin_yang: {
      type: yinYangType,
      description: yinYangDesc
    },
    life_energy_levels,
    soul_resonance,
    finger_guidance,
    sacred_practice
  }
}
