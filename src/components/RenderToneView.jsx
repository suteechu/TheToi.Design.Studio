import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Sparkles, Copy, Check, Layers, Sun, Moon, Trees, Home,
  Building2, Wand2, ShieldCheck, Maximize2, Stamp, ClipboardCopy,
  CheckCircle2, SlidersHorizontal, Eye, FolderOpen, Camera, Share2, ListChecks,
  X, RotateCcw, Grid3X3, LayoutGrid, ZoomIn
} from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

const TONE_PRESETS = [
  {
    num: 1,
    id: 'mist',
    shortcut: '#หมอก',
    title: 'หมอกเช้า (ไซต์จริง)',
    subtitle: 'Tone-Only · คงบริบทตามโมเดล',
    description:
      'แสงแดดเช้าเฉียงอ่อน ๆ ผ่านหมอกบาง เกรดสีฟิล์มธรรมชาติอบอุ่นแนวบ้านและสวน โดยคงรั้วและบริบทรอบบ้านตามโมเดล SketchUp จริง',
    bestFor: 'บ้านทุกสไตล์ที่ต้องการคงไซต์จริง',
    lighting: 'เช้าตรู่ 07:30 น. · 5700K',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(1.03) contrast(0.95) saturate(0.88) sepia(0.08)',
    gradient: 'from-stone-200 via-amber-100 to-slate-300',
    accentBg: 'bg-amber-50 text-amber-800 border-amber-200',
    badgeClass: 'bg-slate-900 text-amber-300',
    swatches: ['#E7E2D8', '#C6A378', '#6B7D5C', '#3C4248'],
    specs: {
      sky: 'ฟ้าขาวนวลอมเทา-ฟ้าอ่อนหม่น + หมอกบางระยะไกล',
      lights: 'ไฟในบ้านสีวอร์มอ่อน 2800K ลอดกระจกพอดีตา',
      interior: 'แดดเช้าลอดม่านโปร่ง ฝ้าขาวนวลไม่เทาไม่เหลือง',
    },
    icon: Sun,
  },
  {
    num: 2,
    id: 'field',
    shortcut: '#ทุ่ง',
    title: 'หมอกเช้าท้องทุ่ง-ภูเขา',
    subtitle: 'Full Countryside Context',
    description:
      'โทนแสงหมอกเช้านุ่มละมุน + ฉากหลังบ้านสวนต่างจังหวัดครบชุด ลานกรวด แผ่นหินทางเดิน ทุ่งนาเขียว ต้นตาลโตนด และภูเขาหินปูนมีหมอกลอยคลุม',
    bestFor: 'บ้านสวน, บ้านพักตากอากาศ, บ้านต่างจังหวัด',
    lighting: 'เช้าตรู่ 07:30 น. · หมอกภูเขา',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(1.01) contrast(0.94) saturate(0.92) sepia(0.14)',
    gradient: 'from-emerald-100 via-lime-50 to-slate-200',
    accentBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    badgeClass: 'bg-emerald-900 text-emerald-200',
    swatches: ['#DDE5E8', '#7FA15A', '#A8794B', '#4B555E'],
    specs: {
      sky: 'ฟ้าหมอกเช้า + แนวภูเขาหินปูนและหมอกลอยคลุม',
      lights: 'ไฟในบ้าน 2800K นุ่มนวลเข้ากับบรรยากาศธรรมชาติ',
      interior: 'แสงเช้านุ่ม วิวทุ่งนา-ต้นไม้จางหมอกนอกหน้าต่าง',
    },
    icon: Trees,
  },
  {
    num: 3,
    id: 'estate',
    shortcut: '#จัดสรร',
    title: 'หมู่บ้านจัดสรรพรีเมียม',
    subtitle: 'Upscale Housing Estate',
    description:
      'แสงเช้าหมอกบางสบายตา + บริบทอยู่ในโครงการหมู่บ้านจัดสรรเกรดพรีเมียม ถนนโครงการสะอาด ขอบทางเท้า รั้วและบ้านข้างเคียงสไตล์เข้าชุด ไม่มีสายไฟรก',
    bestFor: 'บ้านเดี่ยวโครงการ, บ้านจัดสรรในเมือง',
    lighting: 'เช้า 07:30 น. · ถนนโครงการสะอาด',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(1.00) contrast(0.98) saturate(0.86) sepia(0.05)',
    gradient: 'from-slate-200 via-stone-100 to-sky-100',
    accentBg: 'bg-slate-100 text-slate-800 border-slate-300',
    badgeClass: 'bg-slate-800 text-white',
    swatches: ['#E6E9EC', '#B8B2A6', '#6C8460', '#4A5568'],
    specs: {
      sky: 'ฟ้าหมอกเช้าโปร่งสบายตา (ไม่มีเสาไฟ/สายไฟ)',
      lights: 'ไฟเฉลียงและไฟในบ้านอุ่น 2800K กำลังดี',
      interior: 'แสงเช้าผ่านม่านขาว วิวสวนและโครงการสะอาดตา',
    },
    icon: Building2,
  },
  {
    num: 4,
    id: 'estate_green',
    shortcut: '#จัดสรรเขียว',
    title: 'หมู่บ้านจัดสรรติดธรรมชาติ',
    subtitle: 'Low-Density Nature Estate',
    description:
      'แสงเช้าหมอกบาง + หมู่บ้านจัดสรรพรีเมียมติดธรรมชาติ ด้านหน้าและข้างแปลงเป็นถนนโครงการ รั้วและบ้านข้างเคียงสะอาดตาไม่แออัด รายล้อมด้วยแนวต้นไม้โปร่งสบายตา',
    bestFor: 'โครงการโปร่งไม่แออัด, บ้านชานเมืองร่มรื่น',
    lighting: 'เช้า 07:30 น. · โปร่งไม่แออัด',
    previewImg: `${BASE}tone_previews/estate_green.jpg`,
    previewFilter: 'none',
    gradient: 'from-teal-100 via-emerald-50 to-stone-200',
    accentBg: 'bg-teal-50 text-teal-800 border-teal-200',
    badgeClass: 'bg-teal-900 text-teal-200',
    swatches: ['#E0ECE8', '#6B9070', '#B5A894', '#374842'],
    specs: {
      sky: 'ฟ้าหมอกเช้า + แนวต้นไม้ธรรมชาติโปร่ง (ไม่มีทุ่งนา/ภูเขา)',
      lights: 'ไฟกิ่ง ไฟทางเดิน และไฟเฉลียงวอร์ม 2800K ชัดพอดี',
      interior: 'แสงเช้านุ่ม ฝ้าขาวสะอาด วิวแนวไม้เขียวจางหมอก',
    },
    icon: Trees,
  },
  {
    num: 5,
    id: 'clear',
    shortcut: '#ฟ้าใส',
    title: 'ฟ้าใสแค็ตตาล็อก',
    subtitle: 'Clear Blue Sky Catalog',
    description:
      'ท้องฟ้าสีฟ้าสดใสเมฆขาวบาง แสงสายสว่างเคลียร์คมชัดสไตล์แค็ตตาล็อกแบบบ้านไทย สีผนัง/กระเบื้อง/หินตรงตามแบบจริง 100% พุ่มไม้-ขอบทาง-ถนนเรียบร้อย',
    bestFor: 'บ้านปั้นหยา, แค็ตตาล็อกแบบบ้าน, พรีเซนต์สีตรงสเปก',
    lighting: 'สาย 10:00 น. · 5400K เคลียร์ชัด',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(1.08) contrast(1.07) saturate(1.14) hue-rotate(-3deg)',
    gradient: 'from-sky-300 via-blue-200 to-sky-100',
    accentBg: 'bg-sky-50 text-sky-800 border-sky-200',
    badgeClass: 'bg-sky-700 text-white',
    swatches: ['#7AAAF2', '#F4F6F8', '#5E6063', '#528B3A'],
    specs: {
      sky: 'ฟ้าสดใสสะอาดตา + เมฆขาวฟูบาง ไม่มีหมอกหม่น',
      lights: 'ไฟเฉลียงอุ่นอ่อน ๆ 3000K เน้นแสงแดดสายเคลียร์',
      interior: 'สว่างโปร่ง 5400K ผนัง-ฝ้าขาวสะอาด 100%',
    },
    icon: Sun,
  },
  {
    num: 6,
    id: 'clean_evening',
    shortcut: '#เย็นคลีน',
    title: 'เย็นคลีนก่อนค่ำ เปิดไฟอุ่น',
    subtitle: 'Clean Pre-Dusk Glow · โทนที่ 6',
    description:
      'ท้องฟ้าสีฟ้าอ่อนใสไร้เมฆไล่ขอบฟ้าครีมอ่อน (~17:30–18:00 น.) แสงรอบตัวนุ่มเคลียร์ไม่มีเงาแข็ง ผนังขาวสะอาดตัดกับไฟในบ้าน ไฟฝ้า และไฟกิ่ง 2800K–3000K สว่างอบอุ่นชัดเจน',
    bestFor: 'บ้านนอร์ดิก, โมเดิร์นคลีน, โชว์ไฟพร้อมฟ้าใสไร้เมฆ',
    lighting: 'เย็น 17:45 น. · ไร้เมฆ + ไฟอุ่น',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(1.02) contrast(1.05) saturate(1.08) hue-rotate(-5deg)',
    gradient: 'from-sky-200 via-blue-100 to-amber-100',
    accentBg: 'bg-blue-50 text-blue-800 border-blue-200',
    badgeClass: 'bg-blue-700 text-white',
    swatches: ['#9EC5F0', '#F7F3EB', '#F5B963', '#475569'],
    specs: {
      sky: 'ฟ้าอ่อนใสไร้เมฆ ไล่ขอบฟ้าครีมอุ่นสะอาดตา',
      lights: 'เปิดไฟครบทุกจุด 2800K–3000K สว่างอบอุ่นคมชัด',
      interior: 'ไฟในห้องอุ่น 2800K ตัดกับฟ้าเย็นโปร่งนอกหน้าต่าง',
    },
    icon: Sun,
  },
  {
    num: 7,
    id: 'twilight',
    shortcut: '#พลบค่ำ',
    title: 'พลบค่ำ Blue Hour ไฟอุ่น',
    subtitle: 'Luxury Twilight Hero Shot · โทนที่ 7',
    description:
      'ช่วง Blue Hour ฟ้าน้ำเงินครามไล่ขอบฟ้าส้มพีชอ่อน ๆ ตัดกับแสงไฟกิ่ง ไฟดาวน์ไลท์เฉลียง ไฟในบ้านและไฟส่องสวนสีวอร์ม 2700K–3000K ดูหรูหราพรีเมียม',
    bestFor: 'รูปปกโพสต์ขาย, บ้าน Modern Luxury, โชว์ระบบไฟ',
    lighting: 'พลบค่ำ 18:30 น. · ไฟอุ่น 2800K',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(0.68) contrast(1.22) saturate(1.18) hue-rotate(-14deg)',
    gradient: 'from-indigo-950 via-blue-900 to-amber-500/70',
    darkCardVisual: true,
    accentBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    badgeClass: 'bg-indigo-950 text-amber-300',
    swatches: ['#1E2A5A', '#3B5284', '#F5B056', '#FFE5B4'],
    specs: {
      sky: 'ฟ้าน้ำเงินครามเข้มไล่ขอบฟ้าพีชอ่อน (ไม่มืดดำทึบ)',
      lights: 'Hero Warm Lights 2700K–3000K ไฟกิ่ง/ฝ้า/สวนครบ',
      interior: 'สว่างอบอุ่น 2800K ชัดทั้งห้อง ตัดฟ้าครามนอกกระจก',
    },
    icon: Moon,
  },
  {
    num: 8,
    id: 'ai',
    shortcut: '#AI',
    title: 'AI เลือกโทนให้อัตโนมัติ',
    subtitle: 'Smart Auto-Match Mode · โทนที่ 8',
    description:
      'AI วิเคราะห์ทรงหลังคา วัสดุ โทนสี และบริบทจากโมเดล SketchUp แล้วเลือกโทนแสง-ท้องฟ้า-การจัดสวนที่ขับจุดเด่นให้สวยและปิดการขายง่ายที่สุด ล็อกเหมือนกันครบทุกมุม',
    bestFor: 'ต้องการให้ AI คัดโทนที่เหมาะที่สุดให้ทันที',
    lighting: 'Auto-Match ตามสไตล์บ้าน',
    previewImg: null,
    previewFilter: 'none',
    gradient: 'from-slate-900 via-amber-900/80 to-yellow-600/80',
    darkCardVisual: true,
    accentBg: 'bg-amber-50 text-amber-900 border-amber-300',
    badgeClass: 'bg-gradient-to-r from-slate-900 to-amber-700 text-amber-200',
    swatches: ['#0F172A', '#C5A059', '#E2E8F0', '#38BDF8'],
    specs: {
      sky: 'วิเคราะห์อัตโนมัติตามสไตล์บ้าน (บ้านสวน/ปั้นหยา/นอร์ดิก/หรู)',
      lights: 'ล็อกความสว่างและอุณหภูมิแสงสม่ำเสมอครบทุกมุม',
      interior: 'ล็อกโทนภายในเข้าชุดกับภายนอกอัตโนมัติ',
    },
    icon: Wand2,
  },
  {
    num: 9,
    id: 'golden',
    shortcut: '#แดดเย็น',
    title: 'แดดเย็น Golden Hour',
    subtitle: 'Warm Late Afternoon · โทนที่ 9',
    description:
      'แสงแดดบ่ายแก่สีทองอบอุ่น (~16:30–17:30 น.) ทอดเฉียงมุมต่ำ เงาทอดยาวนุ่มนวลสร้างมิติผนัง-ลายไม้-หินตกแต่ง พร้อมเปิดไฟกิ่งและไฟในบ้านสีวอร์มอ่อน ๆ เสริมความหรูหรา',
    bestFor: 'Modern Luxury, Pool Villa, บ้านไม้-อิฐ, บ้านโทนเข้ม',
    lighting: 'บ่ายแก่ 16:45 น. · 6000K สีทอง',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(0.98) contrast(1.06) saturate(1.18) sepia(0.24)',
    gradient: 'from-amber-200 via-orange-100 to-sky-200',
    accentBg: 'bg-amber-50 text-amber-800 border-amber-200',
    badgeClass: 'bg-amber-700 text-white',
    swatches: ['#7FB3D5', '#F5CBA7', '#D48C46', '#4A3B32'],
    specs: {
      sky: 'ฟ้าอ่อนไล่ขอบฟ้าครีมทอง-พีชบาง ๆ (ไม่ส้มแสด)',
      lights: 'ไฟกิ่งและไฟในบ้าน 2800K เปิดเสริมมิติยามเย็น',
      interior: 'ลำแสงบ่ายสีทองพาดพื้นนุ่ม ๆ ฝ้าขาวสะอาดไม่ส้มจัด',
    },
    icon: Sun,
  },
  {
    num: 10,
    id: 'minimal',
    shortcut: '#มินิมอล',
    title: 'มินิมอล / มูจิคลีน',
    subtitle: 'Soft Clean Daylight · โทนที่ 10',
    description:
      'แสงกลางวันฟุ้งนุ่มผ่านเมฆบาง ฟ้าอ่อนโปร่งสบายตา ไร้เงาแข็งกระด้าง คุมโทนขาว-ไม้โอ๊คอ่อน-เขียวเซจ คู่สวนกรวดขาว แผ่นทางเดินเรียบ และไม้ฟอร์มโปร่งสไตล์ญี่ปุ่น/นอร์ดิก',
    bestFor: 'บ้านมูจิ, บ้านนอร์ดิก, โมเดิร์นมินิมอล, คาเฟ่',
    lighting: 'สาย 10:00 น. · 5500K คลีนละมุน',
    previewImg: `${BASE}tone_previews/base_house_1story.jpg`,
    previewFilter: 'brightness(1.10) contrast(0.92) saturate(0.76)',
    gradient: 'from-slate-100 via-stone-50 to-sky-100',
    accentBg: 'bg-stone-50 text-stone-800 border-stone-200',
    badgeClass: 'bg-stone-800 text-white',
    swatches: ['#DBEAFE', '#FFFFFF', '#D6B892', '#8DA38B'],
    specs: {
      sky: 'ฟ้าอ่อนพาสเทลโปร่งสว่าง-ขาวครีม สบายตาแบบญี่ปุ่น',
      lights: 'แสงธรรมชาติฟุ้งนุ่ม High-Key + ไฟอุ่นอ่อน ๆ',
      interior: 'โปร่งสว่างคลีน ฝ้า-ผนังขาวสะอาด ลายไม้โอ๊คอ่อนละมุน',
    },
    icon: Sparkles,
  },
];

const WATERMARK_OPTIONS = [
  { id: 'nitiphan_ud', label: 'nitiphan_ud (ค่าเริ่มต้น)', desc: 'บริษัท นิติพันธ์ เฮ้าส์ ยูดี จำกัด · 092-4123987 / 062-1627265' },
  { id: 'montree', label: 'montree', desc: 'มนตรี ดีไซน์ แอนด์คอนสตรัคชั่น · 095-8582688' },
  { id: 'nipon', label: 'nipon', desc: 'นิพนธ์การช่าง · 093-579-3195' },
  { id: 'none', label: 'ไม่ใส่ลายน้ำ', desc: 'ส่งออกภาพสะอาด 1920×1080 ไม่มีลายน้ำ' },
];

const ROOF_PROFILES = [
  {
    id: 'auto',
    label: 'AI แนะนำตามทรงบ้าน',
    desc: 'เลือกวัสดุมุงจากรูปทรงครอบหลังคาให้สวยที่สุด',
    promptText: 'ให้ AI เลือกวัสดุมุงหลังคาที่เข้ากับทรงบ้านที่สุดจากครอบหลังคาในโมเดล',
  },
  {
    id: 'cpac_wave',
    label: 'ซีแพค ลอน (CPAC)',
    desc: 'กระเบื้องลอนโค้งมาตรฐาน + ครอบสันโค้ง',
    promptText: 'หลังคากระเบื้องซีแพคลอนโค้ง (CPAC Monier) พร้อมครอบสันโค้งละเอียดคมชัด (เปลี่ยนจากครอบหลังคาเรียบในโมเดล)',
  },
  {
    id: 'cpac_flat',
    label: 'กระเบื้องเรียบ (Prestige)',
    desc: 'กระเบื้องแผ่นเรียบ โมเดิร์นหรู ขอบคม',
    promptText: 'หลังคากระเบื้องคอนกรีตแผ่นเรียบ (SCG Prestige / Neustile) รอยต่อแผ่นและครอบสันเหลี่ยมคมชัด (เปลี่ยนจากครอบหลังคาเรียบในโมเดล)',
  },
  {
    id: 'metalsheet_a',
    label: 'เมทัลชีท แบบ A (Standing Seam)',
    desc: 'สันลอนตั้งเรียบหรู สไตล์นอร์ดิก/มูจิ',
    promptText: 'หลังคาเมทัลชีทแบบ A สันลอนตั้ง Standing Seam เรียบหรูไร้สกรู (เปลี่ยนจากครอบหลังคาเรียบในโมเดล)',
  },
  {
    id: 'metalsheet_b',
    label: 'เมทัลชีท แบบ B (ลอนมาตรฐาน 760)',
    desc: 'เมทัลชีท 5 สันลอนมาตรฐาน คมชัด',
    promptText: 'หลังคาเมทัลชีทแบบ B ลอนมาตรฐาน 760 (5 สันลอน) ร่องลอนคมชัด (เปลี่ยนจากครอบหลังคาเรียบในโมเดล)',
  },
  {
    id: 'shingle',
    label: 'ชิงเกิ้ลรูฟ (Shingle)',
    desc: 'แผ่นซ้อนเกล็ด นอร์ดิก/รีสอร์ต/คอตเทจ',
    promptText: 'หลังคาชิงเกิ้ลรูฟ (Asphalt Shingle) ลายเกล็ดซ้อนมีมิติสไตล์รีสอร์ต/นอร์ดิก (เปลี่ยนจากครอบหลังคาเรียบในโมเดล)',
  },
  {
    id: 'ceramic_excella',
    label: 'กระเบื้องเซรามิก Excella',
    desc: 'ผิวเนียนกึ่งเงา พรีเมียมคลาสสิก',
    promptText: 'หลังคากระเบื้องเซรามิกผิวเนียนกึ่งเงา (SCG Excella) หรูหรา คมชัด (เปลี่ยนจากครอบหลังคาเรียบในโมเดล)',
  },
];

const ROOF_COLOR_OPTIONS = [
  {
    id: 'auto_tone',
    label: 'จัดสีหลังคา + เชิงชายตามโทนอัตโนมัติ',
    swatches: ['#4B5563', '#D6D3D1'],
    promptText: 'จัดสีหลังคาและสีเชิงชายให้เข้าชุดกลมกลืนกับโทนสีตัวบ้านและบรรยากาศที่เลือกโดยอัตโนมัติ',
  },
  {
    id: 'charcoal_white',
    label: 'เทาเข้ม/เทาถ่าน + เชิงชายขาว',
    swatches: ['#3B4046', '#F1F3F5'],
    promptText: 'หลังคาสีเทาเข้มด้าน (Matte Charcoal Grey) คู่เชิงชายสีขาวสะอาด',
  },
  {
    id: 'charcoal_wood',
    label: 'เทาถ่าน/ดำด้าน + เชิงชายไม้สัก',
    swatches: ['#2D3136', '#B57B48'],
    promptText: 'หลังคาสีเทาถ่าน/ดำด้าน คู่เชิงชายสีไม้สักอบอุ่น',
  },
  {
    id: 'charcoal_dark',
    label: 'ดำด้าน/เทาเข้ม + เชิงชายดำเข้าชุด',
    swatches: ['#26292E', '#3A3F47'],
    promptText: 'หลังคาสีดำด้าน/เทาเข้ม คู่เชิงชายสีดำด้านเข้าชุดโมเดิร์น',
  },
  {
    id: 'midgrey_cream',
    label: 'เทากลางโมเดิร์น + เชิงชายขาวครีม',
    swatches: ['#6C757D', '#F5F3EE'],
    promptText: 'หลังคาสีเทากลางโมเดิร์น (Modern Grey) คู่เชิงชายสีขาวครีม',
  },
  {
    id: 'brown_cream',
    label: 'น้ำตาลกาแฟ + เชิงชายครีม/ไม้เข้ม',
    swatches: ['#5C4033', '#E8DFD1'],
    promptText: 'หลังคาสีน้ำตาลเข้ม/กาแฟ คู่เชิงชายสีครีมอบอุ่น/ไม้เข้ม',
  },
  {
    id: 'terracotta_wood',
    label: 'ส้มอิฐ/ดินเผา + เชิงชายไม้สัก/ครีม',
    swatches: ['#A64B32', '#C9925B'],
    promptText: 'หลังคาสีส้มอิฐ/ดินเผาธรรมชาติ คู่เชิงชายสีไม้สัก/ครีม',
  },
];

const QUICK_MODIFIERS = [
  { id: 'wet', tag: '+พื้นเปียก', label: 'พื้นเปียกหลังฝน', fullDesc: 'พื้นถนน/ลานเปียกหมาดหลังฝนสะท้อนแสง (+พื้นเปียก)' },
  { id: 'lights', tag: '+ไฟชัด', label: 'เร่งไฟกิ่ง/เฉลียงชัด', fullDesc: 'เร่งไฟกิ่ง/ไฟเฉลียงและไฟในบ้านเด่นชัด (+ไฟชัด)' },
  { id: 'car', tag: '+รถ', label: 'เพิ่มรถจอดหน้าบ้าน', fullDesc: 'มีรถจอดในโรงรถโทนสีเรียบ (+รถ)' },
  { id: 'people', tag: '+คน', label: 'เพิ่มคนพักผ่อน', fullDesc: 'มีคนพักผ่อนในบ้าน/สวน (+คน)' },
  { id: 'garden', tag: '+สวนสวย', label: 'จัดสวนจัดเต็ม', fullDesc: 'จัดสวนหน้าบ้านจัดเต็ม ไม้ฟอร์มสวย/กรวด/ทางเดิน (+สวนสวย)' },
  { id: 'fence', tag: '+รั้วโมเดิร์น', label: 'เติมรั้วโมเดิร์น', fullDesc: 'เติมรั้วและประตูรั้วโมเดิร์นเข้าชุดตัวบ้าน (+รั้วโมเดิร์น)' },
  { id: 'coffee', tag: '+มุมกาแฟ', label: 'มุมจิบกาแฟเฉลียง', fullDesc: 'จัดชุดโต๊ะเก้าอี้มุมจิบกาแฟบนเฉลียง/สวน (+มุมกาแฟ)' },
  { id: 'pool', tag: '+สระว่ายน้ำ', label: 'เพิ่มสระว่ายน้ำ', fullDesc: 'เพิ่มสระว่ายน้ำสไตล์พูลวิลล่าพร้อมเก้าอี้ริมสระ (+สระว่ายน้ำ)' },
  { id: 'pet', tag: '+สัตว์เลี้ยง', label: 'เพิ่มน้องหมา/แมว', fullDesc: 'เพิ่มน้องหมา/แมวนอนเล่นบนสนามหญ้า (+สัตว์เลี้ยง)' },
  { id: 'nowires', tag: '+ไร้สายไฟ', label: 'ย้ำไร้เสา/สายไฟ', fullDesc: 'พื้นที่รอบบ้านสะอาดตา ไร้เสาและสายไฟ 100% (+ไร้สายไฟ)' },
];

const INTERIOR_TONE_OPTIONS = [
  { id: 'auto', label: 'ตามโทนภายนอก (อัตโนมัติ)', shortText: '', promptText: 'ล็อกโทนแสงภายในให้กลมกลืนกับโทนภายนอกที่เลือกโดยอัตโนมัติ (ฝ้าขาวสะอาดไม่ติดเทา/เหลือง)' },
  { id: 'clean_5000k', label: 'ขาวคลีนสว่าง (5000K)', shortText: 'ภายในขาวคลีน 5000K', promptText: 'โทนแสงภายในขาวคลีนสว่างโปร่ง (~5000K) ผนังและฝ้าขาวสะอาดตา เฟอร์นิเจอร์สีตรงจริง' },
  { id: 'muji_3500k', label: 'มูจิอบอุ่น (3500K)', shortText: 'ภายในมูจิอบอุ่น 3500K', promptText: 'โทนแสงภายในมูจิอบอุ่นละมุน (~3500K) แสงธรรมชาติผ่านม่านลินินขาวคู่ลายไม้โอ๊คอ่อน' },
  { id: 'luxury_2700k', label: 'หรูหราไฟวอร์ม (2700K)', shortText: 'ภายในหรูไฟวอร์ม 2700K', promptText: 'โทนแสงภายในหรูหราไฟวอร์ม (~2700K) เปิดไฟหลืบฝ้า ดาวน์ไลท์ และโคมไฟตั้งพื้นอบอุ่นพรีเมียม' },
];

export default function RenderToneView() {
  const [selectedId, setSelectedId] = useState('mist');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'compare'
  const [modalTone, setModalTone] = useState(null);
  const [stories, setStories] = useState(1); // 1 = 6 views, 2 = 7 views (adds upper floor cutaway)
  const [roofProfile, setRoofProfile] = useState('auto');
  const [roofColor, setRoofColor] = useState('auto_tone');
  const [interiorTone, setInteriorTone] = useState('auto');
  const [watermark, setWatermark] = useState('nitiphan_ud');
  const [projectName, setProjectName] = useState('');
  const [projectFolder, setProjectFolder] = useState('');
  const [houseSpec, setHouseSpec] = useState('');
  const [extraNote, setExtraNote] = useState('');
  const [selectedMods, setSelectedMods] = useState([]);
  const [copiedKey, setCopiedKey] = useState('');

  const toggleMod = (id) => {
    setSelectedMods((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const selectedTone = useMemo(
    () => TONE_PRESETS.find((t) => t.id === selectedId) || TONE_PRESETS[0],
    [selectedId]
  );

  const selectedRoofProfile = useMemo(
    () => ROOF_PROFILES.find((r) => r.id === roofProfile) || ROOF_PROFILES[0],
    [roofProfile]
  );

  const selectedRoofColor = useMemo(
    () => ROOF_COLOR_OPTIONS.find((c) => c.id === roofColor) || ROOF_COLOR_OPTIONS[0],
    [roofColor]
  );

  const selectedInteriorTone = useMemo(
    () => INTERIOR_TONE_OPTIONS.find((i) => i.id === interiorTone) || INTERIOR_TONE_OPTIONS[0],
    [interiorTone]
  );

  const buildCardShortcut = (shortcut) => {
    const modTags = QUICK_MODIFIERS.filter((m) => selectedMods.includes(m.id)).map((m) => m.tag);
    return modTags.length > 0 ? `${shortcut} ${modTags.join(' ')}` : shortcut;
  };

  const resetAllOptions = () => {
    setSelectedMods([]);
    setInteriorTone('auto');
    setRoofProfile('auto');
    setRoofColor('auto_tone');
    setExtraNote('');
    showToast('ล้างค่าออปชันเสริมกลับเป็นค่าเริ่มต้นแล้ว');
  };

  const showToast = (msg, key = '') => {
    setToast(msg);
    if (key) setCopiedKey(key);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast('');
      setCopiedKey('');
    }, 2200);
  };

  const copyText = (text, label, key = '') => {
    navigator.clipboard.writeText(text);
    showToast(`คัดลอก "${label}" เรียบร้อย — วางสั่งงานในแชท AI ได้เลย`, key);
  };

  // คำสั่งสั้น (One-Shot)
  const shortCommand = useMemo(() => {
    const parts = [selectedTone.shortcut];
    if (projectName.trim()) parts.push(`โปรเจกต์ ${projectName.trim()}`);
    if (stories === 2) parts.push('บ้าน 2 ชั้น (เพิ่มแปลนชั้นบนด้วย 7 มุม)');
    if (roofProfile !== 'auto') parts.push(`หลังคา${selectedRoofProfile.label}`);
    if (roofColor !== 'auto_tone') {
      parts.push(`สี${selectedRoofColor.label}`);
    } else if (roofProfile !== 'auto') {
      parts.push('จัดสีหลังคา+เชิงชายให้เข้ากับโทน');
    }
    if (watermark === 'none') parts.push('ไม่ใส่ลายน้ำ');
    else if (watermark !== 'nitiphan_ud') parts.push(`ลายน้ำ ${watermark}`);
    if (interiorTone !== 'auto' && selectedInteriorTone.shortText) {
      parts.push(selectedInteriorTone.shortText);
    }
    QUICK_MODIFIERS.forEach((m) => {
      if (selectedMods.includes(m.id)) parts.push(m.tag);
    });
    if (extraNote.trim()) parts.push(extraNote.trim());
    return parts.join(' ');
  }, [selectedTone, projectName, stories, roofProfile, roofColor, selectedRoofProfile, selectedRoofColor, interiorTone, selectedInteriorTone, watermark, selectedMods, extraNote]);

  // คำสั่งเต็มแบบละเอียด (Full Spec Prompt)
  const fullCommand = useMemo(() => {
    const viewSpec =
      stories === 2
        ? 'บ้าน 2 ชั้น (7 มุมมาตรฐานอัตโนมัติ: 01 หน้าตรง + 02 เฉียงหน้า + 03 มุมสูงหน้า + 04 แปลนตัด 3 มิติชั้นล่าง + 05 แปลนตัด 3 มิติชั้นบน + 06 ภายในรับแขก + 07 ภายในห้องนอนใหญ่)'
        : 'บ้าน 1 ชั้น (6 มุมมาตรฐาน: 01 หน้าตรง + 02 เฉียงหน้า + 03 มุมสูงหน้า + 04 แปลนตัด 3 มิติ + 05 ภายในรับแขก + 06 ภายในห้องนอนใหญ่)';
    const wmText =
      watermark === 'none'
        ? 'ไม่ใส่ลายน้ำ'
        : `${watermark} (ลายน้ำคู่มาตรฐาน: กลางภาพจาง 30% ขนาด 50% + ขอบกลางล่างชัด 100%)`;

    const lines = [
      projectName.trim()
        ? `สร้าง/อัปเดตโปรเจกต์: ${projectName.trim()}`
        : 'เชื่อมต่อ SketchUp MCP และจัดชุดเรนเดอร์มาตรฐานให้หน่อยครับ',
      `โทนเรนเดอร์: ${selectedTone.shortcut} (${selectedTone.title})`,
      `ชุดมุมกล้อง: ${viewSpec}`,
      `วัสดุมุงหลังคา (จากครอบหลังคาในโมเดล): ${selectedRoofProfile.promptText}`,
      `สีหลังคาและเชิงชาย: ${selectedRoofColor.promptText}`,
      `โทนแสงมุมภายใน (${stories === 2 ? '06–07' : '05–06'}): ${selectedInteriorTone.promptText}`,
      `ความคมชัด & ขนาด: ล็อก 1920×1080 px (AutoCAD-safe) + AI 4× GPU Supersampling (Real-ESRGAN x4plus)`,
      `พื้นหลังรูปแปลนตัด 3 มิติ (${stories === 2 ? '04 ชั้นล่าง และ 05 ชั้นบน' : '04'}): สนามหญ้าสีเขียวธรรมชาติทั้งหมด + ต้นไม้เล็กน้อยแบบโปร่งตา`,
      `ลายน้ำ: ${wmText}`,
      `องค์ประกอบเสริม: ${
        selectedMods.length > 0
          ? QUICK_MODIFIERS.filter((m) => selectedMods.includes(m.id))
              .map((m) => m.fullDesc)
              .join(' | ')
          : 'ไม่มีรถ | ไม่มีคน (เน้นสถาปัตยกรรมคลีน)'
      } | ผ้าม่านโปร่งสีขาวในหน้าต่างทุกบาน`,
    ];
    if (extraNote.trim()) {
      lines.push(`หมายเหตุเพิ่มเติม: ${extraNote.trim()}`);
    }
    return lines.join('\n');
  }, [selectedTone, stories, selectedRoofProfile, selectedRoofColor, selectedInteriorTone, watermark, projectName, selectedMods, extraNote]);

  const watermarkInfo = useMemo(
    () => WATERMARK_OPTIONS.find((w) => w.id === watermark) || WATERMARK_OPTIONS[0],
    [watermark]
  );

  // ขั้นตอนสั่งงานบ้านหลังใหม่ Step 1 -> Step 4 (คลิกคัดลอกเรียงตามลำดับ)
  const workflowSteps = useMemo(() => {
    const pName = projectName.trim() || '[ชื่อบ้าน / ชื่อลูกค้า เช่น บ้านคุณสมชาย]';
    const pFolder =
      projectFolder.trim() ||
      (projectName.trim() ? `D:\\00_AI-DF\\${projectName.trim()}` : 'D:\\00_AI-DF\\[ชื่อโฟลเดอร์งาน]');
    const storyLabel = stories === 2 ? 'บ้าน 2 ชั้น (7 มุมมาตรฐาน)' : 'บ้าน 1 ชั้น (6 มุมมาตรฐาน)';
    const viewRange = stories === 2 ? '01–07' : '01–06';
    const cutawayLabel =
      stories === 2
        ? 'ผนังตัดแปลนสูง 1.20 ม. แยก 2 ชั้น (3D_Cut_Walls_120_1F ชั้นล่าง และ 3D_Cut_Walls_120_2F ชั้นบน)'
        : 'ผนังตัดแปลนสูง 1.20 ม. (3D_Cut_Walls_120)';
    const contactLine =
      watermark === 'none'
        ? '[ใส่ชื่อเพจ / เบอร์ติดต่อ]'
        : watermarkInfo.desc;

    const step1 = [
      `เริ่มโปรเจกต์บ้านหลังใหม่: ${pName} (${storyLabel})`,
      `โฟลเดอร์งาน: ${pFolder} (สร้างโครงสร้าง 3 โฟลเดอร์มาตรฐาน: scenes / raw_renders / renders)`,
      `เชื่อมต่อ SketchUp MCP เช็กโมเดลที่เปิดอยู่ให้หน่อยครับ และช่วยตรวจสอบ/ติดตั้งรายการมาตรฐานก่อนจัดมุม:`,
      `1) ไฟกิ่งภายนอก (Tag 3D_Wall_Lights สูง ~1.45 ม.)`,
      `2) ไฟดาวน์ไลท์ฝ้าเฉลียงทางเข้า (Tag 3D_Roof)`,
      `3) ${cutawayLabel} — ก๊อปปี้จากผนังเดิมแล้วตัดสูง 1.20 ม. ปิดสันผนัง (ไม่แก้ผนังเดิม)`,
    ].join('\n');

    const step2 = [
      `จัดชุดมุมกล้องมาตรฐาน ${storyLabel} ใน SketchUp MCP ให้หน่อยครับ:`,
      stories === 2
        ? `- 01 หน้าตรง + 02 เฉียงหน้าสวยสุด + 03 มุมสูงหน้า + 04 แปลนตัด 3 มิติชั้นล่าง + 05 แปลนตัด 3 มิติชั้นบน + 06 ภายในรับแขก + 07 ภายในห้องนอนใหญ่`
        : `- 01 หน้าตรง + 02 เฉียงหน้าสวยสุด + 03 มุมสูงหน้า + 04 แปลนตัด 3 มิติ + 05 ภายในรับแขก + 06 ภายในห้องนอนใหญ่`,
      `- Export ภาพต้นฉบับ 1920×1080 ลง ${pFolder}\\scenes\\ พร้อมสร้าง 00_contact_sheet.png ให้ผมตรวจมุมก่อนเรนเดอร์จริงครับ`,
    ].join('\n');

    const step3 = [
      `มุมกล้องโอเคแล้วครับ ให้ Export ภาพล่าสุดจาก SketchUp MCP อีกรอบ แล้วสั่งเรนเดอร์ครบชุดได้เลย:`,
      shortCommand,
      `- รายละเอียดหลังคา (ในโมเดลเป็นครอบหลังคาเรียบ): ${selectedRoofProfile.promptText} | ${selectedRoofColor.promptText}`,
      `(ล็อกขนาด 1920×1080 สำหรับ AutoCAD + รัน AI 4× คมชัดมาตรฐาน + พื้นหลังรูปแปลนตัด ${stories === 2 ? '04 และ 05' : '04'} เป็นสนามหญ้าทั้งหมดมีต้นไม้เล็กน้อย + เซฟชื่อไฟล์ 1_KHD-${viewRange.replace('–', '.jpg ถึง 1_KHD-')}.jpg)`,
    ].join('\n');

    const step4 = [
      `เขียนแคปชันโพสต์ Facebook แบบกระชับ อ่านง่าย สไตล์รับสร้างบ้าน ให้หน่อยครับ:`,
      `- ชื่อแบบบ้าน/โปรเจกต์: ${pName} (${stories === 2 ? 'บ้าน 2 ชั้น' : 'บ้าน 1 ชั้น'})`,
      `- ฟังก์ชัน & พื้นที่ใช้สอย: ${houseSpec.trim() || '[เช่น 3 ห้องนอน 2 ห้องน้ำ 1 ห้องรับแขก 1 ครัว พื้นที่ใช้สอย 135 ตร.ม.]'}`,
      `- โทนภาพที่เรนเดอร์: ${selectedTone.shortcut} (${selectedTone.title})`,
      `- สไตล์การเขียน: กระชับ อ่านจบใน 5 วินาที ใช้อีโมจิพอดี ๆ เน้นจุดเด่นความน่าอยู่ + Call-to-Action ทักแชทปรึกษา/ขอแบบ + แฮชแท็กสายสร้างบ้าน 5–7 คำ`,
      `- ข้อมูลติดต่อท้ายโพสต์: ${contactLine}`,
    ].join('\n');

    return [
      {
        num: '01',
        title: 'เชื่อม SketchUp MCP + แจ้งโฟลเดอร์งาน',
        subtitle: 'เปิดโปรเจกต์ใหม่ เช็กไฟกิ่ง ดาวน์ไลท์ และสร้างผนังตัด 1.20 ม.',
        icon: FolderOpen,
        color: 'bg-blue-600',
        prompt: step1,
      },
      {
        num: '02',
        title: stories === 2 ? 'จัดมุมกล้องบ้าน 2 ชั้น (7 มุม + แปลนชั้นบน)' : 'จัดมุมกล้องบ้าน 1 ชั้น (6 มุมมาตรฐาน)',
        subtitle: 'จัดมุมใน SketchUp + Export scenes ให้ตรวจก่อนเรนเดอร์จริง',
        icon: Camera,
        color: 'bg-emerald-600',
        prompt: step2,
      },
      {
        num: '03',
        title: `สั่งเรนเดอร์จริงโทน ${selectedTone.shortcut}`,
        subtitle: 'Re-export มุมล่าสุด + เรนเดอร์ + AI 4× คม 1080p + ลายน้ำคู่',
        icon: Sparkles,
        color: 'bg-amber-600',
        prompt: step3,
      },
      {
        num: '04',
        title: 'เขียนแคปชันโพสต์ Facebook แบบกระชับ',
        subtitle: 'สรุปจุดขายฟังก์ชันบ้าน + ช่องทางติดต่อ + แฮชแท็กพร้อมโพสต์',
        icon: Share2,
        color: 'bg-indigo-600',
        prompt: step4,
      },
    ];
  }, [projectName, projectFolder, stories, watermark, watermarkInfo, shortCommand, houseSpec, selectedTone, selectedRoofProfile, selectedRoofColor]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-gold-500/40 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="glass-card p-5 md:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white border-slate-700/80">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-300 text-[11px] font-bold tracking-wide">
              <Sparkles size={13} /> SKETCHUP AI RENDER STUDIO · SHORTCUT PICKER
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">
              คลังคีย์ลัดโทนเรนเดอร์ AI <span className="text-gold-400 font-light">เลือกคลิกเดียวพร้อมสั่งงาน</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-300 max-w-2xl">
              คลิกเลือกโทนที่ต้องการแล้วกดคัดลอกคีย์ลัดไปวางในแชท AI ได้ทันที — ระบบล็อกมาตรฐานครบทุกขั้นตอน ทั้งมุมกล้อง 1–2 ชั้น, แปลนตัดพื้นหญ้า, ความคม AI 4× → 1080p และลายน้ำคู่
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 shrink-0">
            <div className="bg-white/10 backdrop-blur rounded-xl px-3.5 py-2.5 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1"><Maximize2 size={11}/> เอาต์พุต CAD</div>
              <div className="text-sm font-bold text-white mt-0.5">1920 × 1080 px</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl px-3.5 py-2.5 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1"><Sparkles size={11}/> ความคมชัด</div>
              <div className="text-sm font-bold text-emerald-300 mt-0.5">AI 4× GPU 5K→1080p</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl px-3.5 py-2.5 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1"><Layers size={11}/> ชุดมุมกล้อง</div>
              <div className="text-sm font-bold text-gold-300 mt-0.5">1 ชั้น 6 มุม · 2 ชั้น 7 มุม</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl px-3.5 py-2.5 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1"><Stamp size={11}/> ลายน้ำคู่</div>
              <div className="text-sm font-bold text-sky-300 mt-0.5">กลาง 30% + ล่าง 100%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tone Spec Lightbox Modal */}
      {modalTone && (
        <div
          onClick={() => setModalTone(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className={`relative aspect-video w-full bg-gradient-to-br ${modalTone.gradient}`}>
              {modalTone.previewImg ? (
                <img
                  src={modalTone.previewImg}
                  alt={modalTone.title}
                  style={modalTone.previewFilter && modalTone.previewFilter !== 'none' ? { filter: modalTone.previewFilter } : undefined}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold">
                  {modalTone.shortcut} · {modalTone.title}
                </div>
              )}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className={`px-3.5 py-1.5 rounded-xl text-sm font-extrabold shadow-lg ${modalTone.badgeClass}`}>
                  {modalTone.num}. {modalTone.shortcut}
                </span>
                <span className="bg-slate-900/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-xl">
                  {modalTone.lighting}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setModalTone(null)}
                className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-900 text-white p-2 rounded-full shadow-lg transition-all"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{modalTone.title}</h3>
                  <p className="text-xs text-slate-500">{modalTone.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const cmd = buildCardShortcut(modalTone.shortcut);
                    setSelectedId(modalTone.id);
                    copyText(cmd, cmd, `modal-${modalTone.id}`);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Copy size={14} /> คัดลอก {buildCardShortcut(modalTone.shortcut)}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{modalTone.description}</p>
              {modalTone.specs && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-bold text-slate-900 mb-1">ท้องฟ้า & บรรยากาศ</div>
                    <div className="text-xs text-slate-600">{modalTone.specs.sky}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-bold text-slate-900 mb-1">แสงไฟสถาปัตยกรรม</div>
                    <div className="text-xs text-slate-600">{modalTone.specs.lights}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-bold text-slate-900 mb-1">ล็อกโทนมุมภายใน (05–06)</div>
                    <div className="text-xs text-slate-600">{modalTone.specs.interior}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tone Preset Cards / Visual Compare Grid */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
          <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Eye size={16} className="text-gold-600" />
            เลือกโทนแสงและบรรยากาศ (คลิกการ์ดเพื่อเลือก หรือกดปุ่มคัดลอกคีย์ลัดทันที)
          </h3>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-200/70 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                  viewMode === 'cards' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid size={13} /> การ์ดละเอียด
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compare')}
                className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                  viewMode === 'compare' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Grid3X3 size={13} /> เทียบภาพโทนชิดกัน
              </button>
            </div>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">ทั้งหมด {TONE_PRESETS.length} โทน</span>
          </div>
        </div>

        {viewMode === 'compare' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TONE_PRESETS.filter((t) => t.previewImg).map((tone) => {
              const isSelected = tone.id === selectedId;
              const cmd = buildCardShortcut(tone.shortcut);
              const isCopied = copiedKey === `cmp-${tone.id}`;
              return (
                <div
                  key={tone.id}
                  onClick={() => setSelectedId(tone.id)}
                  className={`group cursor-pointer rounded-2xl overflow-hidden bg-slate-900 relative border-2 transition-all ${
                    isSelected
                      ? 'border-gold-500 ring-2 ring-gold-400/50 shadow-xl'
                      : 'border-slate-200 hover:border-slate-400 shadow-sm'
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <img
                      src={tone.previewImg}
                      alt={tone.title}
                      style={tone.previewFilter && tone.previewFilter !== 'none' ? { filter: tone.previewFilter } : undefined}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shadow-md ${tone.badgeClass}`}>
                        {tone.num}. {tone.shortcut}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalTone(tone);
                      }}
                      title="ขยายดูภาพและสเปกโทน"
                      className="absolute top-2.5 right-2.5 bg-slate-900/75 hover:bg-slate-900 text-white p-1.5 rounded-lg backdrop-blur-sm transition-all"
                    >
                      <ZoomIn size={14} />
                    </button>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{tone.title}</div>
                        <div className="text-[10px] text-slate-300 truncate">{tone.lighting}</div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(tone.id);
                          copyText(cmd, cmd, `cmp-${tone.id}`);
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold shrink-0 flex items-center gap-1 transition-all ${
                          isCopied ? 'bg-emerald-500 text-white' : 'bg-white/95 hover:bg-gold-400 text-slate-900'
                        }`}
                      >
                        {isCopied ? <Check size={12} /> : <Copy size={12} />}
                        {isCopied ? 'แล้ว!' : 'คัดลอก'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {TONE_PRESETS.map((tone) => {
            const Icon = tone.icon;
            const isSelected = tone.id === selectedId;
            const isCopied = copiedKey === `card-${tone.id}`;

            return (
              <div
                key={tone.id}
                onClick={() => setSelectedId(tone.id)}
                className={`group cursor-pointer rounded-2xl overflow-hidden bg-white transition-all duration-300 flex flex-col border-2 ${
                  isSelected
                    ? 'border-gold-500 shadow-[0_12px_35px_rgba(197,160,89,0.22)] -translate-y-1'
                    : 'border-slate-200/70 hover:border-slate-300 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                {/* Visual Thumbnail / Atmospheric Banner */}
                <div className={`relative h-36 w-full overflow-hidden bg-gradient-to-br ${tone.gradient}`}>
                  {tone.previewImg ? (
                    <img
                      src={tone.previewImg}
                      alt={tone.title}
                      style={tone.previewFilter && tone.previewFilter !== 'none' ? { filter: tone.previewFilter } : undefined}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full p-4 flex flex-col justify-between relative">
                      <div className="absolute inset-0 opacity-20 pointer-events-none flex items-end justify-end pr-3 pb-1">
                        <Icon size={88} className={tone.darkCardVisual ? 'text-white' : 'text-slate-700'} />
                      </div>
                      <div className="flex gap-1.5 relative z-10">
                        {tone.swatches.map((hex) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className="w-5 h-5 rounded-full border border-white/70 shadow-sm"
                            title={hex}
                          />
                        ))}
                      </div>
                      <div className={`relative z-10 text-[11px] font-semibold ${tone.darkCardVisual ? 'text-white/90' : 'text-slate-700'}`}>
                        {tone.lighting}
                      </div>
                    </div>
                  )}

                  {/* Shortcut Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className={`px-3 py-1 rounded-xl text-sm font-extrabold tracking-tight shadow-lg ${tone.badgeClass}`}>
                      {tone.num}. {tone.shortcut}
                    </span>
                  </div>

                  {/* Selected Pill */}
                  {isSelected && (
                    <div className="absolute top-3 right-3 bg-gold-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Check size={12} /> กำลังเลือก
                    </div>
                  )}

                  {/* Lighting Strip on Image cards */}
                  {tone.previewImg && (
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                      <span className="bg-slate-900/75 backdrop-blur-sm text-white text-[10px] font-medium px-2.5 py-1 rounded-lg">
                        {tone.lighting}
                      </span>
                      <div className="flex gap-1 bg-white/80 backdrop-blur-sm p-1 rounded-full">
                        {tone.swatches.map((hex) => (
                          <span key={hex} style={{ backgroundColor: hex }} className="w-3 h-3 rounded-full border border-white" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">{tone.title}</h4>
                        <p className="text-[11px] text-slate-400 font-medium">{tone.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{tone.description}</p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    <div className={`text-[11px] font-medium px-2.5 py-1.5 rounded-lg border ${tone.accentBg}`}>
                      เหมาะกับ: {tone.bestFor}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const cmd = buildCardShortcut(tone.shortcut);
                          setSelectedId(tone.id);
                          copyText(cmd, cmd, `card-${tone.id}`);
                        }}
                        className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all truncate ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : isSelected
                            ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white'
                        }`}
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                        <span className="truncate">
                          {isCopied ? `คัดลอกแล้ว!` : `คัดลอก ${buildCardShortcut(tone.shortcut)}`}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalTone(tone);
                        }}
                        title="ดูภาพใหญ่และสเปกโทน"
                        className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all shrink-0"
                      >
                        <ZoomIn size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      {/* Interactive One-Shot Command Builder */}
      <div className="glass-card p-5 md:p-6 border border-slate-200/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-slate-900 text-gold-400">
              <SlidersHorizontal size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">ตัวสร้างคำสั่งเรนเดอร์ด่วน (Command Builder)</h3>
              <p className="text-xs text-slate-500">เลือกจำนวนชั้น + ลายน้ำ + ออปชันเสริม แล้วกดคัดลอกไปวางในแชทสั่งเรนเดอร์ได้เลย</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold self-start">
            โทนที่เลือก: <span className="text-slate-900">{selectedTone.shortcut}</span> ({selectedTone.title})
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Controls */}
          <div className="lg:col-span-6 space-y-5">
            {/* Stories Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">1. จำนวนชั้นบ้าน (จัดชุดมุมกล้องอัตโนมัติ)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setStories(1)}
                  className={`p-3 rounded-xl border-2 text-left transition-all ${
                    stories === 1
                      ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <Home size={15} className={stories === 1 ? 'text-gold-400' : 'text-slate-400'} />
                    บ้าน 1 ชั้น (6 มุมมาตรฐาน)
                  </div>
                  <div className={`text-[11px] mt-1 ${stories === 1 ? 'text-slate-300' : 'text-slate-500'}`}>
                    นอก 3 · แปลน 3D (04) · ใน 2
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setStories(2)}
                  className={`p-3 rounded-xl border-2 text-left transition-all ${
                    stories === 2
                      ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <Building2 size={15} className={stories === 2 ? 'text-gold-400' : 'text-slate-400'} />
                    บ้าน 2 ชั้น (7 มุมมาตรฐาน)
                  </div>
                  <div className={`text-[11px] mt-1 ${stories === 2 ? 'text-slate-300' : 'text-slate-500'}`}>
                    เพิ่ม 04 แปลนชั้นล่าง + 05 แปลนชั้นบน
                  </div>
                </button>
              </div>
            </div>

            {/* Roof Material & Fascia Color Selection */}
            <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3.5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label className="block text-xs font-bold text-slate-800">
                    2. วัสดุมุงหลังคา <span className="font-normal text-slate-500">(สำหรับโมเดลที่ใส่แค่ครอบหลังคาเรียบ)</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {ROOF_PROFILES.map((rf) => (
                    <button
                      key={rf.id}
                      type="button"
                      onClick={() => setRoofProfile(rf.id)}
                      className={`p-2 rounded-xl border text-left transition-all ${
                        roofProfile === rf.id
                          ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="text-[11px] font-bold leading-tight">{rf.label}</div>
                      <div className={`text-[10px] mt-0.5 truncate ${roofProfile === rf.id ? 'text-slate-300' : 'text-slate-500'}`}>
                        {rf.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-2">
                  สีหลังคา + สีเชิงชาย <span className="font-normal text-slate-500">(จัดตามโทนอัตโนมัติ หรือเลือกคู่สีเอง)</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ROOF_COLOR_OPTIONS.map((rc) => (
                    <button
                      key={rc.id}
                      type="button"
                      onClick={() => setRoofColor(rc.id)}
                      className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                        roofColor === rc.id
                          ? 'border-gold-500 bg-amber-50 text-slate-900 ring-1 ring-gold-400 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <span className="flex -space-x-1">
                        {rc.swatches.map((hex) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className="w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                          />
                        ))}
                      </span>
                      <span>{rc.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Watermark Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">3. ลายน้ำคู่มาตรฐาน (กลาง 30% ขนาด 50% + ขอบกลางล่าง 100%)</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {WATERMARK_OPTIONS.map((wm) => (
                  <button
                    key={wm.id}
                    type="button"
                    onClick={() => setWatermark(wm.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      watermark === wm.id
                        ? 'border-gold-500 bg-amber-50/70 ring-1 ring-gold-400'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{wm.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 truncate">{wm.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">4. ชื่อโปรเจกต์ / ลูกค้า (ไม่บังคับ)</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="เช่น บ้านคุณสมชาย หนองคาย"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">5. หมายเหตุเพิ่ม (ไม่บังคับ)</label>
                <input
                  type="text"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  placeholder="เช่น ผนังขาวครีม หลังคาเทาเข้ม"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>

            {/* Interior Tone Override */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                6. โทนแสงมุมภายใน ({stories === 2 ? '06–07' : '05–06'}) <span className="font-normal text-slate-500">(ปรับแยกจากภายนอกได้)</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {INTERIOR_TONE_OPTIONS.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setInteriorTone(it.id)}
                    className={`px-2.5 py-2 rounded-xl border text-[11px] font-bold text-left transition-all ${
                      interiorTone === it.id
                        ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-bold text-slate-700">
                  7. ออปชันเสริมบรรยากาศ & พร็อพ (คลิกเลือกพ่วงได้หลายอัน{selectedMods.length > 0 ? ` · เลือกอยู่ ${selectedMods.length}` : ''})
                </label>
                {(selectedMods.length > 0 || interiorTone !== 'auto' || roofProfile !== 'auto' || roofColor !== 'auto_tone' || extraNote.trim()) && (
                  <button
                    type="button"
                    onClick={resetAllOptions}
                    className="text-[11px] font-bold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1"
                  >
                    <RotateCcw size={12} /> ล้างค่าทั้งหมด
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {QUICK_MODIFIERS.map((mod) => {
                  const active = selectedMods.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleMod(mod.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-white hover:border-slate-300'
                      }`}
                    >
                      {active ? `✓ ${mod.tag} (${mod.label})` : `${mod.tag} ${mod.label}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Output */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Short Command Box */}
            <div className="rounded-2xl bg-slate-900 text-white p-4 border border-slate-700 shadow-lg">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                  คำสั่งสั้น (แนะนำ — ก๊อปปี้ส่งแชทได้เลย)
                </span>
                <button
                  type="button"
                  onClick={() => copyText(shortCommand, 'คำสั่งสั้น', 'short-cmd')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    copiedKey === 'short-cmd'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gold-500 hover:bg-gold-400 text-slate-950'
                  }`}
                >
                  {copiedKey === 'short-cmd' ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === 'short-cmd' ? 'คัดลอกแล้ว!' : 'คัดลอกคำสั่งสั้น'}
                </button>
              </div>
              <div className="font-mono text-sm bg-slate-950/70 rounded-xl px-4 py-3 text-emerald-300 border border-slate-800 break-words">
                {shortCommand}
              </div>
            </div>

            {/* Full Spec Prompt Box */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  คำสั่งครบชุด (Full Spec Prompt)
                </span>
                <button
                  type="button"
                  onClick={() => copyText(fullCommand, 'คำสั่งครบชุด', 'full-cmd')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    copiedKey === 'full-cmd'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white hover:bg-slate-900 text-slate-700 hover:text-white border border-slate-200'
                  }`}
                >
                  {copiedKey === 'full-cmd' ? <Check size={14} /> : <ClipboardCopy size={14} />}
                  {copiedKey === 'full-cmd' ? 'คัดลอกแล้ว!' : 'คัดลอกครบชุด'}
                </button>
              </div>
              <pre className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-sans bg-white rounded-xl p-3.5 border border-slate-200/80 flex-1">
                {fullCommand}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Step-by-Step New House Workflow Prompts (1 -> 4) */}
      <div className="glass-card p-5 md:p-6 border border-slate-200/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 text-gold-400">
              <ListChecks size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                คู่มือพร้อมสั่งงานบ้านหลังใหม่ตั้งแต่เริ่ม <span className="text-gold-600">(Step 1 → Step 4)</span>
              </h3>
              <p className="text-xs text-slate-500">
                ไม่ต้องจำคำสั่งเอง — กรอกชื่อบ้าน/โฟลเดอร์ด้านล่างครั้งเดียว แล้วกดคัดลอกส่งแชทเรียงทีละขั้น 1 → 2 → 3 → 4 ได้เลย
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              copyText(
                `${workflowSteps[0].prompt}\n\n---\n${workflowSteps[1].prompt}`,
                'Step 1 + Step 2 รวมกัน',
                'step-1-2'
              )
            }
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 self-start ${
              copiedKey === 'step-1-2'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-gold-300 shadow-sm'
            }`}
          >
            {copiedKey === 'step-1-2' ? <Check size={14} /> : <Copy size={14} />}
            {copiedKey === 'step-1-2' ? 'คัดลอก Step 1+2 แล้ว!' : 'คัดลอก Step 1+2 รวมในครั้งเดียว'}
          </button>
        </div>

        {/* Quick Context Inputs shared with Step 1-4 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5 bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">ชื่อโปรเจกต์ / ชื่อลูกค้า</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="เช่น บ้านคุณสมชาย_อุดร"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-slate-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">ลิงก์/พาธโฟลเดอร์งาน (ปล่อยว่าง = อัตโนมัติ)</label>
            <input
              type="text"
              value={projectFolder}
              onChange={(e) => setProjectFolder(e.target.value)}
              placeholder={projectName.trim() ? `D:\\00_AI-DF\\${projectName.trim()}` : 'D:\\00_AI-DF\\ชื่อบ้าน'}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-mono focus:outline-none focus:border-slate-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">ฟังก์ชัน & พื้นที่ (ใช้ใน Step 4 โพสต์ Facebook)</label>
            <input
              type="text"
              value={houseSpec}
              onChange={(e) => setHouseSpec(e.target.value)}
              placeholder="เช่น 3 นอน 2 น้ำ 1 จอดรถ · 135 ตร.ม."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-slate-900"
            />
          </div>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {workflowSteps.map((step) => {
            const StepIcon = step.icon;
            const stepKey = `wf-step-${step.num}`;
            const isCopied = copiedKey === stepKey;
            return (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3 hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-xl ${step.color} text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm`}>
                        {step.num}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                          <StepIcon size={14} className="text-slate-500" />
                          {step.title}
                        </h4>
                        <p className="text-[11px] text-slate-500">{step.subtitle}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(step.prompt, `Step ${step.num}: ${step.title}`, stepKey)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                        isCopied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white'
                      }`}
                    >
                      {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      {isCopied ? 'คัดลอกแล้ว!' : `คัดลอกขั้น ${step.num}`}
                    </button>
                  </div>
                  <pre className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed font-sans bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    {step.prompt}
                  </pre>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Permanent Standard Checklist Strip */}
      <div className="glass-card p-5 border border-slate-200/70">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
          <ShieldCheck size={15} className="text-emerald-600" />
          มาตรฐานบังคับที่ระบบทำให้เองอัตโนมัติทุกคีย์ลัด
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div className="font-bold text-slate-900 mb-1">1. ผนังตัดแปลนสูง 1.20 ม.</div>
            <p className="text-slate-600 leading-relaxed">
              ก๊อปปี้ผนังเดิมมาตัดสูง 1.20 ม. พร้อมปิดสันผนัง ไม่แก้ผนังเดิม บ้าน 2 ชั้นแยก <code className="text-[11px] bg-white px-1 rounded">04 ชั้นล่าง</code> + <code className="text-[11px] bg-white px-1 rounded">05 ชั้นบน</code>
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div className="font-bold text-slate-900 mb-1">2. พื้นหลังรูปแปลนตัดทุกโทน</div>
            <p className="text-slate-600 leading-relaxed">
              รูปแปลน 3 มิติ (04 / 05) ใช้พื้นหลัง <strong>สนามหญ้าสีเขียวทั้งหมด + ต้นไม้เล็กน้อย</strong> เสมอ อ่านผังห้องง่ายชัดเจน
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div className="font-bold text-slate-900 mb-1">3. ความคม AI 4× → 1920×1080</div>
            <p className="text-slate-600 leading-relaxed">
              รัน Real-ESRGAN 4× บน RTX 2080 Ti (5K) แล้วย่อล็อก <strong>1920×1080 px</strong> พอดีเป๊ะ ใส่ใน AutoCAD ได้ไม่เพี้ยน
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <div className="font-bold text-slate-900 mb-1">4. ลายน้ำคู่ & ไฟภายนอกครบ</div>
            <p className="text-slate-600 leading-relaxed">
              เช็กไฟกิ่งภายนอก + ดาวน์ไลท์เฉลียงก่อนเรนเดอร์ ปิดท้ายด้วยลายน้ำคู่ <strong>กลาง 30% (ขนาด 50%) + ขอบกลางล่าง 100%</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
