/* =========================================
   CyberShield — Complete Script
   - Light / Dark Theme Switcher
   - Bilingual Support (TH / EN)
   - Threat Detail Modal (6 Deep-Dive Profiles)
   - Password Analyzer + Secure Generator (CSPRNG)
   - Cyber Hygiene Checklist + Phishing Quiz (4 Cases)
   - CyberShield Assistant Chatbot (API-ready sendMessageToAI)
   ========================================= */

const translations = {
  th: {
    'meta.title': 'CyberShield | ศูนย์ความรู้ความมั่นคงปลอดภัยทางไซเบอร์',
    'nav.overview': 'ภาพรวม',
    'nav.threats': 'ภัยคุกคาม',
    'nav.pillars': 'หลักการป้องกัน',
    'nav.tools': 'เครื่องมือตรวจสอบ',
    'nav.practices': 'แนวทางปฏิบัติ',
    'nav.assessment': 'แบบทดสอบ 10 ข้อ',

    'theme.dark': 'โหมดมืด',
    'theme.light': 'โหมดสว่าง',
    'font.groupLabel': 'ปรับขนาดตัวอักษร',
    'font.decrease': 'ลดขนาดตัวอักษร',
    'font.reset': 'รีเซ็ตขนาดปกติ 100%',
    'font.increase': 'เพิ่มขนาดตัวอักษร',
    'font.current': 'ปัจจุบัน',

    'hero.badge': 'ศูนย์ความรู้ความมั่นคงปลอดภัยทางไซเบอร์',
    'hero.title': 'ปกป้องโลกดิจิทัลของคุณด้วยความมั่นคงปลอดภัยทางไซเบอร์',
    'hero.description':
      'เรียนรู้วิธีรับมือกับภัยคุกคามทางไซเบอร์สมัยใหม่ เข้าใจหลักการ Zero Trust และการเข้ารหัสข้อมูล พร้อมเครื่องมือตรวจสอบความปลอดภัยเบื้องต้นสำหรับบุคคลทั่วไปและองค์กร',
    'hero.ctaPrimary': 'สำรวจภัยคุกคาม',
    'hero.ctaSecondary': 'ทดสอบความปลอดภัย',
    'hero.stat1': 'เหตุละเมิดเกิดจากความผิดพลาดของมนุษย์',
    'hero.stat2': 'ลดความเสี่ยงบัญชีถูกยึดได้มากกว่า 99%',
    'hero.stat3': 'การเฝ้าระวังและอัปเดตแพตช์อย่างต่อเนื่อง',

    'terminal.active': 'ทำงานอยู่',
    'terminal.cmd': 'audit --network --encryption --identity',
    'terminal.firewall': 'ไฟร์วอลล์ (Firewall)',
    'terminal.protected': 'ป้องกันแล้ว',
    'terminal.tls': 'การเข้ารหัส TLS 1.3',
    'terminal.mfa': 'ยืนยันตัวตนหลายชั้น (MFA)',
    'terminal.enabled': 'เปิดใช้งาน',
    'terminal.phishing': 'ตัวกรองฟิชชิง (Anti-Phishing)',
    'terminal.monitoring': 'กำลังตรวจจับ',
    'terminal.posture': 'ระดับความพร้อมของระบบ',

    'threats.eyebrow': '01 // ภูมิทัศน์ภัยคุกคาม',
    'threats.title': 'ภัยคุกคามทางไซเบอร์ที่พบบ่อย',
    'threats.subtitle': 'ทำความรู้จักรูปแบบการโจมตีหลักที่ผู้ไม่หวังดีใช้ คลิกที่แต่ละการ์ดเพื่อดูตัวอย่างสถานการณ์จริง สัญญาณเตือน และวิธีรับมือเชิงลึก',
    'threats.severityCritical': 'วิกฤต',
    'threats.severityHigh': 'ความเสี่ยงสูง',
    'threats.severityMedium': 'ปานกลาง',
    'threats.defenseLabel': 'วิธีป้องกัน:',
    'threats.viewDetails': 'ดูรายละเอียดเชิงลึก',

    'threats.t1.title': 'ฟิชชิง (Phishing)',
    'threats.t1.desc':
      'การปลอมแปลงอีเมล ข้อความ SMS หรือเว็บไซต์ให้ดูน่าเชื่อถือ เพื่อหลอกขโมยรหัสผ่าน รหัส OTP หรือข้อมูลบัตรเครดิต',
    'threats.t1.tip': 'ตรวจสอบชื่อโดเมนทุกครั้ง อย่าคลิกลิงก์เร่งด่วน และใช้ Passkey หรือ 2FA',

    'threats.t2.title': 'แรนซัมแวร์ (Ransomware)',
    'threats.t2.desc':
      'มัลแวร์ที่เข้ารหัสไฟล์และระบบทั้งหมดของเหยื่อ ทำให้ไม่สามารถใช้งานได้ แล้วเรียกร้องค่าไถ่เพื่อแลกกับกุญแจถอดรหัส',
    'threats.t2.tip': 'สำรองข้อมูลแบบ 3-2-1 อัปเดตระบบปฏิบัติการสม่ำเสมอ และจำกัดสิทธิ์ผู้ใช้',

    'threats.t3.title': 'วิศวกรรมสังคม (Social Engineering)',
    'threats.t3.desc':
      'การใช้จิตวิทยาหลอกล่อหรือแอบอ้างเป็นเจ้าหน้าที่ ฝ่ายไอที หรือผู้บริหาร เพื่อให้เหยื่อเปิดเผยข้อมูลลับโดยสมัครใจ',
    'threats.t3.tip': 'ยืนยันตัวตนผู้ติดต่อผ่านช่องทางทางการแยกต่างหากก่อนส่งข้อมูลทุกครั้ง',

    'threats.t4.title': 'การโจมตีแบบ DDoS',
    'threats.t4.desc':
      'การส่งคำขอจำนวนมหาศาลจากเครือข่ายบอตเข้าสู่เซิร์ฟเวอร์เป้าหมายพร้อมกัน จนเว็บไซต์หรือบริการล่มและไม่สามารถให้บริการได้',
    'threats.t4.tip': 'ใช้ระบบ CDN, WAF และกำหนด Rate Limiting เพื่อกรองทราฟฟิกผิดปกติ',

    'threats.t5.title': 'การดักจับข้อมูลกลางทาง (MITM)',
    'threats.t5.desc':
      'ผู้โจมตีแทรกตัวอยู่ระหว่างผู้ใช้กับเซิร์ฟเวอร์ โดยเฉพาะบน Wi-Fi สาธารณะที่ไม่ปลอดภัย เพื่อดักอ่านหรือแก้ไขข้อมูล',
    'threats.t5.tip': 'ใช้งานเว็บไซต์ HTTPS เท่านั้น และเชื่อมต่อผ่าน VPN เมื่อใช้ Wi-Fi สาธารณะ',

    'threats.t6.title': 'ช่องโหว่ Zero-Day & Injection',
    'threats.t6.desc':
      'การโจมตีช่องโหว่ในซอฟต์แวร์ที่ยังไม่มีแพตช์แก้ไข หรือการแทรกคำสั่งอันตราย เช่น SQL Injection และ XSS เข้าสู่ระบบเว็บ',
    'threats.t6.tip': 'ตรวจสอบและกรองอินพุตเสมอ ทำ Code Audit และอัปเดตไลบรารีอย่างต่อเนื่อง',

    'modal.scenarioTitle': 'ตัวอย่างสถานการณ์จริง',
    'modal.signsTitle': 'สัญญาณเตือนที่ควรระวัง',
    'modal.stepsTitle': 'ขั้นตอนการรับมือเมื่อตกเป็นเหยื่อ',
    'modal.hotline': 'แจ้งเหตุฉุกเฉิน: 1441',
    'modal.close': 'ปิดหน้าต่าง',

    'pillars.eyebrow': '02 // สถาปัตยกรรมหลัก',
    'pillars.title': 'เสาหลักของความมั่นคงปลอดภัย (CIA Triad)',
    'pillars.subtitle': 'รากฐานสำคัญในการออกแบบระบบและนโยบายรักษาความปลอดภัยสารสนเทศระดับสากล',
    'pillars.c.title': 'การรักษาความลับ (Confidentiality)',
    'pillars.c.desc':
      'มั่นใจว่าข้อมูลสำคัญจะสามารถเข้าถึงได้เฉพาะผู้ที่มีสิทธิ์เท่านั้น ผ่านการเข้ารหัสข้อมูล (Encryption) การควบคุมสิทธิ์ (RBAC) และการยืนยันตัวตน',
    'pillars.i.title': 'ความถูกต้องครบถ้วน (Integrity)',
    'pillars.i.desc':
      'ป้องกันไม่ให้ข้อมูลถูกแก้ไข เปลี่ยนแปลง หรือปลอมแปลงโดยไม่ได้รับอนุญาต โดยใช้ค่าแฮช (Hashing) ลายเซ็นดิจิทัล และบันทึกตรวจสอบ (Audit Logs)',
    'pillars.a.title': 'ความพร้อมใช้งาน (Availability)',
    'pillars.a.desc':
      'ทำให้ระบบและข้อมูลพร้อมใช้งานอยู่เสมอเมื่อผู้มีสิทธิ์ต้องการ ผ่านระบบสำรองข้อมูล (Backup) การกระจายโหลด และแผนกู้คืนระบบฉุกเฉิน',
    'pillars.ztTag': 'แนวคิด ZERO TRUST',
    'pillars.ztTitle': '“ไม่ไว้วางใจโดยอัตโนมัติ ตรวจสอบทุกครั้ง” (Never Trust, Always Verify)',
    'pillars.ztDesc':
      'แนวคิด Zero Trust ปฏิเสธความเชื่อเดิมว่าทุกอย่างภายในเครือข่ายองค์กรปลอดภัย โดยบังคับให้ตรวจสอบตัวตน อุปกรณ์ และสิทธิ์การเข้าถึงแบบน้อยที่สุด (Least Privilege) ในทุกคำขอ',

    'tools.eyebrow': '03 // ห้องทดลองแบบโต้ตอบ',
    'tools.title': 'ห้องทดลองและเครื่องมือประเมินความปลอดภัย',
    'tools.subtitle': 'ประมวลผลภายในเบราว์เซอร์ของคุณ 100% ไม่มีการส่งรหัสผ่านหรือข้อมูลส่วนตัวไปยังเซิร์ฟเวอร์ใดๆ',
    'tools.localOnly': 'ประมวลผลในเครื่อง',

    'tools.pw.title': 'ตรวจสอบความแข็งแกร่งของรหัสผ่าน',
    'tools.pw.desc': 'ทดลองพิมพ์รหัสผ่านตัวอย่างเพื่อวิเคราะห์ความซับซ้อนและดูคำแนะนำในการปรับปรุง',
    'tools.pw.placeholder': 'พิมพ์รหัสผ่านตัวอย่างที่นี่...',
    'tools.pw.show': 'แสดง',
    'tools.pw.hide': 'ซ่อน',
    'tools.pw.empty': 'กรุณากรอกรหัสผ่านเพื่อตรวจสอบ',
    'tools.pw.weak': 'ระดับความปลอดภัย: อ่อนมาก (คาดเดาได้ง่าย)',
    'tools.pw.fair': 'ระดับความปลอดภัย: พอใช้ (ควรเพิ่มความยาวและอักขระ)',
    'tools.pw.good': 'ระดับความปลอดภัย: ดี (เหมาะสำหรับใช้งานทั่วไป)',
    'tools.pw.strong': 'ระดับความปลอดภัย: แข็งแกร่งมาก',
    'tools.pw.c1': 'ความยาวอย่างน้อย 12 ตัวอักษร',
    'tools.pw.c2': 'มีตัวอักษรพิมพ์ใหญ่ (A-Z)',
    'tools.pw.c3': 'มีตัวอักษรพิมพ์เล็ก (a-z)',
    'tools.pw.c4': 'มีตัวเลข (0-9)',
    'tools.pw.c5': 'มีอักขระพิเศษ (!@#$%^&*)',

    'tools.gen.title': 'เครื่องมือสร้างรหัสผ่านปลอดภัย',
    'tools.gen.badge': 'สุ่มเชิงเข้ารหัส',
    'tools.gen.desc': 'สุ่มรหัสผ่านแบบเข้ารหัสเชิงปลอดภัยภายในเบราว์เซอร์ เลือกความยาวและชนิดอักขระได้ตามต้องการ',
    'tools.gen.copy': 'คัดลอก',
    'tools.gen.copied': 'คัดลอกแล้ว!',
    'tools.gen.length': 'ความยาวรหัสผ่าน',
    'tools.gen.upper': 'ตัวพิมพ์ใหญ่ (A-Z)',
    'tools.gen.lower': 'ตัวพิมพ์เล็ก (a-z)',
    'tools.gen.numbers': 'ตัวเลข (0-9)',
    'tools.gen.symbols': 'อักขระพิเศษ (!@#$)',
    'tools.gen.generate': 'สุ่มรหัสผ่านใหม่',
    'tools.gen.testNow': 'ส่งไปทดสอบ',

    'tools.check.title': 'แบบประเมินสุขอนามัยไซเบอร์',
    'tools.check.desc': 'เลือกหัวข้อที่คุณปฏิบัติอยู่เป็นประจำเพื่อดูระดับความพร้อมในการป้องกันตัวของคุณ',
    'tools.check.q1': 'เปิดใช้งานการยืนยันตัวตน 2 ชั้น (2FA / MFA) กับบัญชีสำคัญทั้งหมด',
    'tools.check.q2': 'ใช้รหัสผ่านที่ไม่ซ้ำกันในแต่ละเว็บไซต์ หรือใช้ Password Manager',
    'tools.check.q3': 'อัปเดตระบบปฏิบัติการ เบราว์เซอร์ และแอปพลิเคชันให้เป็นเวอร์ชันล่าสุดเสมอ',
    'tools.check.q4': 'สำรองข้อมูลสำคัญไว้บนคลาวด์หรือไดรฟ์ภายนอกอย่างสม่ำเสมอ',
    'tools.check.q5': 'ตรวจสอบลิงก์และผู้ส่งทุกครั้งก่อนคลิกหรือดาวน์โหลดไฟล์แนบ',
    'tools.check.q6': 'หลีกเลี่ยงการทำธุรกรรมการเงินผ่าน Wi-Fi สาธารณะโดยไม่ใช้ VPN',
    'tools.check.fbLow': 'เริ่มต้นติ๊กเลือกข้อที่คุณทำอยู่เพื่อประเมินผล',
    'tools.check.fbMid': 'กำลังเริ่มต้นได้ดี ลองเพิ่มการป้องกันในข้อที่เหลือเพื่อลดความเสี่ยง',
    'tools.check.fbHigh': 'ยอดเยี่ยม! คุณมีพื้นฐานด้านความปลอดภัยทางไซเบอร์ที่แข็งแรง',
    'tools.check.fbPerfect': 'สมบูรณ์แบบ! คุณปฏิบัติตามมาตรฐานความปลอดภัยครบทุกข้อแล้ว',

    'tools.quiz.title': 'แบบจำลองทดสอบ Phishing',
    'tools.quiz.desc': 'พิจารณาข้อความจำลองต่อไปนี้แล้วทายว่าเป็น "ของจริง" หรือ "มิจฉาชีพ" พร้อมดูจุดสังเกต',
    'tools.quiz.legit': 'ของจริง',
    'tools.quiz.phishing': 'มิจฉาชีพ',
    'tools.quiz.next': 'ข้อถัดไป',
    'tools.quiz.finish': 'ดูผลคะแนน',
    'tools.quiz.restart': 'เริ่มทำแบบทดสอบใหม่',
    'tools.quiz.correct': 'ถูกต้อง! คุณจับสังเกตได้อย่างแม่นยำ',
    'tools.quiz.wrong': 'ยังไม่ถูกต้อง! ลองดูจุดสังเกตด้านล่าง',
    'tools.quiz.summaryPerfect': 'ยอดเยี่ยมมาก! คุณแยกแยะข้อความ Phishing และข้อความจริงได้ครบทุกข้อ',
    'tools.quiz.summaryGood': 'ทำได้ดี! คุณจับพิรุธได้ส่วนใหญ่ แต่ยังควรระวังจุดสังเกตเรื่องโดเมนและลิงก์ปลอม',
    'tools.quiz.summaryLow': 'ควรระมัดระวังเพิ่มเติม ลองทบทวนจุดสังเกตเรื่องผู้ส่ง ลิงก์ปลอม และคำเร่งรัดในแต่ละข้อดูอีกครั้ง',

    'practices.eyebrow': '04 // แนวทางปฏิบัติที่ทำได้ทันที',
    'practices.title': 'แนวทางปฏิบัติที่ดีที่สุด (Best Practices)',
    'practices.subtitle': '5 นิสัยด้านความปลอดภัยที่ช่วยลดความเสี่ยงทางไซเบอร์ได้จริงในชีวิตประจำวัน',
    'practices.p1.title': 'ใช้ Passphrase หรือ Password Manager',
    'practices.p1.desc':
      'ตั้งรหัสผ่านยาว 14 ตัวอักษรขึ้นไป ไม่ใช้ข้อมูลส่วนตัว เช่น วันเกิด และห้ามใช้รหัสผ่านซ้ำกันระหว่างบัญชีธนาคารกับโซเชียลมีเดีย',
    'practices.p2.title': 'เปิดใช้งาน MFA / Passkey ทุกบัญชี',
    'practices.p2.desc':
      'เลือกใช้แอป Authenticator หรือ Hardware Security Key แทนการรับรหัสผ่าน SMS เพื่อป้องกันการโจมตีแบบ SIM Swapping',
    'practices.p3.title': 'ยึดหลักการสำรองข้อมูล 3-2-1',
    'practices.p3.desc':
      'เก็บข้อมูลไว้ 3 ชุด บนสื่อบันทึกต่างกัน 2 ประเภท และเก็บไว้นอกสถานที่หรือคลาวด์อย่างน้อย 1 ชุด เพื่อรับมือกับแรนซัมแวร์และฮาร์ดแวร์เสีย',
    'practices.p4.title': 'อัปเดตซอฟต์แวร์ทันทีที่มีแพตช์ความปลอดภัย',
    'practices.p4.desc':
      'เปิดอัปเดตอัตโนมัติสำหรับ OS, เบราว์เซอร์, เราเตอร์ และอุปกรณ์ IoT เพราะช่องโหว่เก่ามักเป็นเป้าหมายแรกของการโจมตีอัตโนมัติ',
    'practices.p5.title': 'ตรวจสอบสิทธิ์แอปและลดรอยเท้าดิจิทัล',
    'practices.p5.desc':
      'เพิกถอนสิทธิ์แอปที่ไม่ใช้งาน ลบบัญชีเก่าที่ไม่จำเป็น และจำกัดการเปิดเผยข้อมูลส่วนตัวในที่สาธารณะ',

    'exam.eyebrow': '05 // ประเมินความเข้าใจ',
    'exam.title': 'แบบทดสอบความรู้ Cyber Security (10 ข้อ)',
    'exam.subtitle': 'ทบทวนความเข้าใจจากเนื้อหาทั้งหมดบนเว็บไซต์ ทั้งภัยคุกคาม หลักการป้องกัน CIA Triad, Zero Trust, แนวทางปฏิบัติ และสายด่วนฉุกเฉิน',
    'exam.scoreLabel': 'คะแนน:',
    'exam.next': 'ข้อถัดไป',
    'exam.finish': 'ดูผลคะแนนรวม',
    'exam.restart': 'ทำแบบทดสอบใหม่อีกครั้ง',
    'exam.correctHead': 'ถูกต้อง! ยอดเยี่ยมมาก',
    'exam.wrongHead': 'ยังไม่ถูกต้อง — มาดูคำอธิบายกัน',
    'exam.reviewTitle': 'สรุปคำตอบทั้ง 10 ข้อ',
    'exam.yourAnswer': 'คำตอบของคุณ:',
    'exam.correctAnswer': 'คำตอบที่ถูกต้อง:',
    'exam.rankExpert': 'ระดับ: CYBER GUARDIAN (ผู้เชี่ยวชาญ)',
    'exam.rankPro': 'ระดับ: SECURITY DEFENDER (ผู้พิทักษ์ไซเบอร์)',
    'exam.rankLearner': 'ระดับ: CYBER LEARNER (กำลังพัฒนา)',
    'exam.rankStarter': 'ระดับ: BEGINNER (ควรทบทวนเนื้อหาเพิ่มเติม)',
    'exam.descExpert': 'สุดยอด! คุณเข้าใจหลักการความมั่นคงปลอดภัยทางไซเบอร์และวิธีรับมือภัยคุกคามได้อย่างแม่นยำมาก',
    'exam.descPro': 'ทำได้ดีมาก! คุณมีพื้นฐานด้าน Cyber Security ที่แข็งแรง ลองทบทวนข้อที่พลาดด้านล่างเพื่อความแม่นยำ 100%',
    'exam.descLearner': 'เริ่มต้นได้ดี! ลองอ่านรายละเอียดในการ์ดภัยคุกคามและแนวทางปฏิบัติบนหน้าเว็บเพิ่มเติม แล้วกลับมาลองใหม่',
    'exam.descStarter': 'แนะนำให้ลองทบทวนเนื้อหาในส่วนที่ 01–04 และคลิกดูรายละเอียดภัยคุกคามแต่ละหัวข้อ แล้วลองทำแบบทดสอบอีกครั้งครับ',

    'footer.tagline': 'ความรู้คือแนวป้องกันด่านแรกในโลกไซเบอร์',
    'footer.about':
      'แพลตฟอร์มการเรียนรู้ด้านความมั่นคงปลอดภัยทางไซเบอร์ เพื่อสร้างภูมิคุ้มกันดิจิทัลให้บุคคลทั่วไปและองค์กร',
    'footer.emergencyTitle': 'ช่องทางแจ้งเหตุฉุกเฉินภัยไซเบอร์ (ไทย)',
    'footer.h1.name': 'ศูนย์ AOC / ตำรวจไซเบอร์ (บช.สอท.)',
    'footer.h1.desc': 'แจ้งเหตุหลอกลวงออนไลน์และอายัดบัญชีม้า ตลอด 24 ชม.',
    'footer.h2.name': 'ศูนย์ประสานการรักษาความมั่นคงปลอดภัยระบบคอมพิวเตอร์ฯ',
    'footer.h2.desc': 'แจ้งเหตุภัยคุกคามทางไซเบอร์และช่องโหว่ (สกมช. / NCSA)',
    'footer.h3.name': 'ศูนย์ช่วยเหลือและจัดการปัญหาออนไลน์ (1212 OCC)',
    'footer.h3.desc': 'ปรึกษาปัญหาการซื้อขายออนไลน์และเว็บไซต์ผิดกฎหมาย (ETDA)',
    'footer.refTitle': 'แหล่งอ้างอิงมาตรฐานความปลอดภัย',
    'footer.ref1': 'NIST Cybersecurity Framework (CSF)',
    'footer.ref2': 'OWASP Top 10 Web Application Security Risks',
    'footer.ref3': 'สำนักงานคณะกรรมการการรักษาความมั่นคงปลอดภัยไซเบอร์แห่งชาติ',
    'footer.ref4': 'CIS Critical Security Controls',
    'footer.note': 'รองรับโหมดขาว-ดำ และ 2 ภาษา (TH / EN)',
    'footer.copy': '© 2026 CyberShield Project. สงวนลิขสิทธิ์เพื่อการศึกษาและการสร้างความตระหนักรู้ด้านไซเบอร์',

    'chat.fab': 'ผู้ช่วย AI',
    'chat.title': 'CyberShield Assistant',
    'chat.subtitle': 'ผู้ช่วยด้านความปลอดภัยทางไซเบอร์',
    'chat.typing': 'CyberShield Assistant กำลังพิมพ์...',
    'chat.placeholder': 'พิมพ์คำถามด้าน Cyber Security...',
    'chat.send': 'ส่ง',
    'chat.q1': 'วิธีเช็กลิงก์ปลอม?',
    'chat.q2': 'โดนแฮกทำอย่างไร?',
    'chat.q3': '2FA คืออะไร?',
    'chat.modeDemo': 'โหมดจำลอง (Demo)',
    'chat.modeLive': 'เชื่อมต่อ Gemini AI แล้ว',
    'chat.apiBtnLabel': 'API Key',
    'chat.settingsBtn': 'ตั้งค่า Google Gemini API Key',
    'chat.apiTitle': 'เชื่อมต่อ Google Gemini API',
    'chat.getApiKey': 'รับ API Key ↗',
    'chat.apiNote': 'API Key จะถูกเก็บไว้เฉพาะในเบราว์เซอร์ของคุณ (localStorage) ไม่มีการบันทึกลงในโค้ดหรือ GitHub',
    'chat.apiKeyLabel': 'Google API Key',
    'chat.modelLabel': 'โมเดล Gemini',
    'chat.saveKey': 'บันทึก Key',
    'chat.clearKey': 'ล้าง Key',
    'chat.savedMsg': 'เชื่อมต่อ Google Gemini AI เรียบร้อยแล้ว พร้อมสนทนาได้เลยครับ!',
    'chat.clearedMsg': 'ล้าง API Key แล้ว — กลับสู่โหมดจำลอง (Demo)',
    'chat.invalidKeyMsg': 'กรุณากรอก Google API Key ให้ถูกต้อง (มักขึ้นต้นด้วย AIza)',
    'chat.errAuth': 'ไม่สามารถเชื่อมต่อได้: API Key ไม่ถูกต้องหรือหมดสิทธิ์ใช้งาน กรุณาตรวจสอบที่ปุ่ม API Key ด้านบน',
    'chat.errQuota': 'ใช้งานเกินโควตาที่กำหนด (429) กรุณารอสักครู่หรือเปลี่ยนโมเดลที่ปุ่ม API Key ด้านบน',
    'chat.errBusy': 'เซิร์ฟเวอร์ Google Gemini กำลังมีผู้ใช้งานหนาแน่นชั่วคราว (503) กรุณาลองส่งใหม่อีกครั้งในอีกสักครู่ หรือเลือกโมเดลอื่นที่ปุ่ม API Key ด้านบน',
    'chat.errGeneric': 'เกิดข้อผิดพลาดในการเชื่อมต่อ Google Gemini API กรุณาตรวจสอบอินเทอร์เน็ตหรือ API Key',
    'chat.welcome':
      'สวัสดีครับ! ผมคือ CyberShield Assistant ผู้ช่วยด้านความปลอดภัยทางไซเบอร์ คุณสามารถสอบถามได้เลย หรือกดปุ่ม **API Key** ด้านบนเพื่อเชื่อมต่อ Google Gemini AI ของคุณครับ'
  },

  en: {
    'meta.title': 'CyberShield | Cyber Security Awareness Portal',
    'nav.overview': 'Overview',
    'nav.threats': 'Threats',
    'nav.pillars': 'Core Pillars',
    'nav.tools': 'Security Lab',
    'nav.practices': 'Best Practices',
    'nav.assessment': '10-Q Quiz',

    'theme.dark': 'Dark',
    'theme.light': 'Light',
    'font.groupLabel': 'Adjust font size',
    'font.decrease': 'Decrease font size',
    'font.reset': 'Reset to default 100%',
    'font.increase': 'Increase font size',
    'font.current': 'Current',

    'hero.badge': 'CYBER SECURITY AWARENESS PORTAL',
    'hero.title': 'Protect Your Digital World with Modern Cyber Security',
    'hero.description':
      'Learn how to defend against evolving cyber threats, master Zero Trust and encryption fundamentals, and test your personal readiness with built-in browser tools.',
    'hero.ctaPrimary': 'Explore Threats',
    'hero.ctaSecondary': 'Test Your Security',
    'hero.stat1': 'of breaches involve human error or social engineering',
    'hero.stat2': 'blocks over 99% of automated account takeover attacks',
    'hero.stat3': 'continuous monitoring and timely security patching',

    'terminal.active': 'ACTIVE',
    'terminal.cmd': 'audit --network --encryption --identity',
    'terminal.firewall': 'Perimeter Firewall',
    'terminal.protected': 'PROTECTED',
    'terminal.tls': 'TLS 1.3 Encryption',
    'terminal.mfa': 'Multi-Factor Auth (MFA)',
    'terminal.enabled': 'ENABLED',
    'terminal.phishing': 'Anti-Phishing Filter',
    'terminal.monitoring': 'MONITORING',
    'terminal.posture': 'System Security Posture',

    'threats.eyebrow': '01 // THREAT LANDSCAPE',
    'threats.title': 'Common Cyber Threats',
    'threats.subtitle': 'Understand primary attack vectors. Click any card to inspect real-world scenarios, warning signs, and incident response steps.',
    'threats.severityCritical': 'Critical',
    'threats.severityHigh': 'High Risk',
    'threats.severityMedium': 'Medium',
    'threats.defenseLabel': 'Defense:',
    'threats.viewDetails': 'View deep dive',

    'threats.t1.title': 'Phishing Attacks',
    'threats.t1.desc':
      'Fraudulent emails, SMS messages, or spoofed websites crafted to steal passwords, OTP codes, or payment credentials.',
    'threats.t1.tip': 'Verify sender domains carefully, avoid urgent links, and adopt Passkeys or 2FA.',

    'threats.t2.title': 'Ransomware',
    'threats.t2.desc':
      'Malicious software that encrypts files and locks systems, demanding payment in exchange for a decryption key.',
    'threats.t2.tip': 'Maintain 3-2-1 offline backups, patch systems regularly, and enforce least privilege.',

    'threats.t3.title': 'Social Engineering',
    'threats.t3.desc':
      'Psychological manipulation where attackers impersonate IT staff, support agents, or executives to extract sensitive data.',
    'threats.t3.tip': 'Always verify identities through an independent, official channel before sharing data.',

    'threats.t4.title': 'DDoS Attacks',
    'threats.t4.desc':
      'Distributed Denial-of-Service floods target servers with massive botnet traffic, making websites and APIs unavailable.',
    'threats.t4.tip': 'Deploy a CDN, Web Application Firewall (WAF), and adaptive rate limiting.',

    'threats.t5.title': 'Man-in-the-Middle (MITM)',
    'threats.t5.desc':
      'Attackers intercept or alter communication between a user and server, especially over unsecured public Wi-Fi.',
    'threats.t5.tip': 'Insist on HTTPS connections and use a trusted VPN whenever on public networks.',

    'threats.t6.title': 'Zero-Day & Injection',
    'threats.t6.desc':
      'Exploitation of unpatched software flaws or injecting malicious code such as SQL Injection and XSS into web apps.',
    'threats.t6.tip': 'Sanitize all inputs, perform regular code audits, and keep dependencies patched.',

    'modal.scenarioTitle': 'Real-World Scenario',
    'modal.signsTitle': 'Warning Signs & Red Flags',
    'modal.stepsTitle': 'Incident Response Steps',
    'modal.hotline': 'Emergency Hotline: 1441',
    'modal.close': 'Close',

    'pillars.eyebrow': '02 // CORE ARCHITECTURE',
    'pillars.title': 'Foundations of Security (CIA Triad)',
    'pillars.subtitle': 'The universal model behind resilient security engineering and information governance.',
    'pillars.c.title': 'Confidentiality',
    'pillars.c.desc':
      'Ensures sensitive information is accessible only to authorized individuals via encryption, role-based access control (RBAC), and strong authentication.',
    'pillars.i.title': 'Integrity',
    'pillars.i.desc':
      'Protects data from unauthorized alteration or tampering using cryptographic hashing, digital signatures, and immutable audit logs.',
    'pillars.a.title': 'Availability',
    'pillars.a.desc':
      'Guarantees that systems and data remain reliably accessible when needed through redundancy, backups, load balancing, and disaster recovery.',
    'pillars.ztTag': 'ZERO TRUST MODEL',
    'pillars.ztTitle': '“Never Trust, Always Verify”',
    'pillars.ztDesc':
      'Zero Trust eliminates implicit trust inside any network perimeter, requiring continuous verification of user identity, device posture, and least-privilege access for every request.',

    'tools.eyebrow': '03 // INTERACTIVE LAB',
    'tools.title': 'Interactive Security Lab & Tools',
    'tools.subtitle': 'Runs 100% locally in your browser. No passwords or personal data ever leave your device.',
    'tools.localOnly': 'Client-Side Only',

    'tools.pw.title': 'Password Strength Analyzer',
    'tools.pw.desc': 'Type a sample password to measure its complexity, estimated entropy, and security criteria.',
    'tools.pw.placeholder': 'Type a sample password here...',
    'tools.pw.show': 'Show',
    'tools.pw.hide': 'Hide',
    'tools.pw.empty': 'Enter a password to evaluate',
    'tools.pw.weak': 'Strength: Very Weak (Easily guessed)',
    'tools.pw.fair': 'Strength: Fair (Add length & variety)',
    'tools.pw.good': 'Strength: Good (Solid everyday security)',
    'tools.pw.strong': 'Strength: Very Strong',
    'tools.pw.c1': 'At least 12 characters long',
    'tools.pw.c2': 'Contains uppercase letters (A-Z)',
    'tools.pw.c3': 'Contains lowercase letters (a-z)',
    'tools.pw.c4': 'Contains numbers (0-9)',
    'tools.pw.c5': 'Contains special symbols (!@#$%^&*)',

    'tools.gen.title': 'Secure Password Generator',
    'tools.gen.badge': 'CSPRNG',
    'tools.gen.desc': 'Generate cryptographically random passwords locally with customizable length and character sets.',
    'tools.gen.copy': 'Copy',
    'tools.gen.copied': 'Copied!',
    'tools.gen.length': 'Password Length',
    'tools.gen.upper': 'Uppercase (A-Z)',
    'tools.gen.lower': 'Lowercase (a-z)',
    'tools.gen.numbers': 'Numbers (0-9)',
    'tools.gen.symbols': 'Symbols (!@#$)',
    'tools.gen.generate': 'Generate New',
    'tools.gen.testNow': 'Test Strength',

    'tools.check.title': 'Cyber Hygiene Checklist',
    'tools.check.desc': 'Check the habits you currently practice to calculate your personal cyber readiness score.',
    'tools.check.q1': 'Enabled Two-Factor Authentication (2FA / MFA) on all critical accounts',
    'tools.check.q2': 'Use unique passwords for every site or rely on a Password Manager',
    'tools.check.q3': 'Keep OS, browsers, and applications updated to the latest security patches',
    'tools.check.q4': 'Back up important files regularly to cloud storage or an external drive',
    'tools.check.q5': 'Inspect links and senders carefully before clicking or opening attachments',
    'tools.check.q6': 'Avoid banking or sensitive logins on public Wi-Fi without a VPN',
    'tools.check.fbLow': 'Check the items you already follow to evaluate your readiness.',
    'tools.check.fbMid': 'Good start! Adopt the remaining habits to significantly reduce your risk.',
    'tools.check.fbHigh': 'Great job! You have a strong personal cyber security baseline.',
    'tools.check.fbPerfect': 'Excellent! You follow every essential cyber hygiene standard.',

    'tools.quiz.title': 'Phishing Simulation Quiz',
    'tools.quiz.desc': 'Inspect each simulated message and decide whether it is "Legitimate" or "Phishing", then review the clues.',
    'tools.quiz.legit': 'Legitimate',
    'tools.quiz.phishing': 'Phishing',
    'tools.quiz.next': 'Next Case',
    'tools.quiz.finish': 'View Results',
    'tools.quiz.restart': 'Restart Quiz',
    'tools.quiz.correct': 'Correct! You spotted the clues accurately.',
    'tools.quiz.wrong': 'Not quite! Review the key indicators below.',
    'tools.quiz.summaryPerfect': 'Outstanding! You accurately identified every legitimate and phishing scenario.',
    'tools.quiz.summaryGood': 'Well done! You caught most threats—stay sharp on spoofed domains and urgent hooks.',
    'tools.quiz.summaryLow': 'Keep practicing! Review sender domains, URLs, and urgency tactics in each case.',

    'practices.eyebrow': '04 // ACTIONABLE GUIDE',
    'practices.title': 'Cyber Security Best Practices',
    'practices.subtitle': 'Five practical habits that dramatically reduce everyday digital risk.',
    'practices.p1.title': 'Use Passphrases or a Password Manager',
    'practices.p1.desc':
      'Create passwords of 14+ characters, avoid personal details like birthdays, and never reuse the same password across banking and social accounts.',
    'practices.p2.title': 'Enable MFA & Passkeys Everywhere',
    'practices.p2.desc':
      'Prefer Authenticator apps or hardware security keys over SMS codes to defend against SIM-swapping attacks.',
    'practices.p3.title': 'Follow the 3-2-1 Backup Rule',
    'practices.p3.desc':
      'Keep 3 copies of important data on 2 different media types, with at least 1 copy stored off-site or in the cloud to survive ransomware or hardware failure.',
    'practices.p4.title': 'Install Security Updates Promptly',
    'practices.p4.desc':
      'Turn on automatic updates for your OS, browser, router, and IoT devices—known unpatched flaws are the primary target of automated scanners.',
    'practices.p5.title': 'Audit Permissions & Minimize Digital Footprint',
    'practices.p5.desc':
      'Revoke access from unused apps, delete dormant accounts, and limit sensitive personal details shared publicly online.',

    'exam.eyebrow': '05 // KNOWLEDGE ASSESSMENT',
    'exam.title': 'Cyber Security Knowledge Quiz (10 Questions)',
    'exam.subtitle': 'Test your understanding of everything covered on this site: threats, CIA Triad, Zero Trust, best practices, and emergency hotlines.',
    'exam.scoreLabel': 'Score:',
    'exam.next': 'Next Question',
    'exam.finish': 'View Final Score',
    'exam.restart': 'Retake Quiz',
    'exam.correctHead': 'Correct! Well done.',
    'exam.wrongHead': 'Not quite — here is why:',
    'exam.reviewTitle': 'Review All 10 Questions',
    'exam.yourAnswer': 'Your answer:',
    'exam.correctAnswer': 'Correct answer:',
    'exam.rankExpert': 'RANK: CYBER GUARDIAN',
    'exam.rankPro': 'RANK: SECURITY DEFENDER',
    'exam.rankLearner': 'RANK: CYBER LEARNER',
    'exam.rankStarter': 'RANK: STARTER (REVIEW RECOMMENDED)',
    'exam.descExpert': 'Outstanding! You have mastered the core cyber security principles and threat responses covered on this portal.',
    'exam.descPro': 'Great work! You have a solid security foundation—review any missed questions below to hit 100%.',
    'exam.descLearner': 'Good effort! Revisit the threat detail modals and best practices above, then try again.',
    'exam.descStarter': 'Take a quick review through Sections 01–04 and click the threat cards to explore real-world examples, then retake the quiz!',

    'footer.tagline': 'Awareness is your first line of defense in cyberspace.',
    'footer.about':
      'A cyber security education portal dedicated to building digital resilience for individuals and organizations.',
    'footer.emergencyTitle': 'Thailand Cyber Emergency Hotlines',
    'footer.h1.name': 'AOC Center / Cyber Crime Investigation Bureau (CCIB)',
    'footer.h1.desc': '24/7 online scam reporting & emergency bank account freeze',
    'footer.h2.name': 'Thailand Computer Emergency Response Team',
    'footer.h2.desc': 'Cyber incident coordination & vulnerability reporting (NCSA)',
    'footer.h3.name': '1212 Online Complaint Center (OCC)',
    'footer.h3.desc': 'E-commerce disputes & illegal website consultation (ETDA)',
    'footer.refTitle': 'Security Standards & References',
    'footer.ref1': 'NIST Cybersecurity Framework (CSF)',
    'footer.ref2': 'OWASP Top 10 Web Application Security Risks',
    'footer.ref3': 'National Cyber Security Agency of Thailand (NCSA)',
    'footer.ref4': 'CIS Critical Security Controls',
    'footer.note': 'Supports Light/Dark Mode & Bilingual (TH / EN)',
    'footer.copy': '© 2026 CyberShield Project. All rights reserved for cyber security education & awareness.',

    'chat.fab': 'AI Assistant',
    'chat.title': 'CyberShield Assistant',
    'chat.subtitle': 'Cyber Security Helper',
    'chat.typing': 'CyberShield Assistant is typing...',
    'chat.placeholder': 'Ask a cyber security question...',
    'chat.send': 'Send',
    'chat.q1': 'How to spot fake links?',
    'chat.q2': 'What if I got hacked?',
    'chat.q3': 'What is 2FA?',
    'chat.modeDemo': 'Demo Mode',
    'chat.modeLive': 'Gemini AI Connected',
    'chat.apiBtnLabel': 'API Key',
    'chat.settingsBtn': 'Google Gemini API Key Settings',
    'chat.apiTitle': 'Connect Google Gemini API',
    'chat.getApiKey': 'Get API Key ↗',
    'chat.apiNote': 'Your API key is stored locally in your browser (localStorage) only and never saved to code or GitHub.',
    'chat.apiKeyLabel': 'Google API Key',
    'chat.modelLabel': 'Gemini Model',
    'chat.saveKey': 'Save Key',
    'chat.clearKey': 'Clear Key',
    'chat.savedMsg': 'Connected to Google Gemini AI! You can start chatting right away.',
    'chat.clearedMsg': 'API key cleared — switched back to Demo Mode.',
    'chat.invalidKeyMsg': 'Please enter a valid Google API key (usually starts with AIza).',
    'chat.errAuth': 'Authentication failed: API key is invalid or unauthorized. Please check it via the API Key button above.',
    'chat.errQuota': 'Rate limit or quota exceeded (429). Please wait a moment or switch models via the API Key button above.',
    'chat.errBusy': 'Google Gemini servers are temporarily experiencing high demand (503). Please try again shortly or switch models via the API Key button above.',
    'chat.errGeneric': 'Could not connect to Google Gemini API. Please verify your network or API key.',
    'chat.welcome':
      'Hello! I am CyberShield Assistant. Ask me anything about cyber security, or click the **API Key** button above to connect your Google Gemini AI.'
  }
};

/* =========================================
   1. Threat Deep-Dive Modal Data (t1..t6)
   ========================================= */
const threatDetails = {
  t1: {
    severityClass: 'high',
    severityKey: 'threats.severityHigh',
    titleKey: 'threats.t1.title',
    overviewKey: 'threats.t1.desc',
    th: {
      scenario:
        'ผู้ใช้ได้รับข้อความ SMS อ้างว่ามาจากธนาคารแจ้งว่า "บัญชีของคุณถูกระงับชั่วคราว กรุณายืนยันตัวตนภายใน 30 นาที" พร้อมลิงก์ที่หน้าตาคล้ายเว็บธนาคารจริงทุกประการ เมื่อเหยื่อกรอกชื่อผู้ใช้ รหัสผ่าน และ OTP มิจฉาชีพจะนำไปโอนเงินออกทันที',
      signs: [
        'ชื่อโดเมนสะกดผิดเล็กน้อย เช่น kbank-verify-th.com หรือใช้ลิงก์ย่อ (Short URL)',
        'ใช้ถ้อยคำเร่งรัด ข่มขู่ให้รีบดำเนินการทันทีเพื่อให้ไม่มีเวลาตรวจสอบ',
        'ขอให้กรอกรหัสผ่าน, PIN, รหัส OTP หรือติดตั้งไฟล์ .APK นอกสโตร์ทางการ',
        'อีเมลผู้ส่งไม่ตรงกับโดเมนทางการขององค์กร เช่น ใช้ @gmail.com แอบอ้างเป็นธนาคาร'
      ],
      steps: [
        'ตัดการเชื่อมต่ออินเทอร์เน็ตหากเผลอดาวน์โหลดไฟล์แปลกปลอม และหยุดกรอกข้อมูลทันที',
        'เปลี่ยนรหัสผ่านบัญชีที่เกี่ยวข้องและทุกบัญชีที่ใช้รหัสผ่านซ้ำกัน พร้อมเปิดใช้ 2FA',
        'ติดต่อธนาคารเพื่ออายัดบัญชี/บัตร และโทรสายด่วน AOC 1441 ทันทีหากมีความเสียหายทางการเงิน',
        'เก็บหลักฐานภาพหน้าจอ SMS อีเมล ลิงก์ และสลิปโอนเงินเพื่อแจ้งความออนไลน์'
      ]
    },
    en: {
      scenario:
        'A user receives an SMS pretending to be from their bank stating "Your account is temporarily suspended, verify within 30 minutes" with a pixel-perfect cloned login page. Once credentials and an OTP are entered, attackers immediately drain the account.',
      signs: [
        'Slightly misspelled lookalike domains (e.g. bank-verify-alert.com) or shortened URLs',
        'Artificial urgency or threats designed to stop you from verifying calmly',
        'Requests for passwords, PINs, OTP codes, or sideloading unknown app packages',
        'Sender address does not match the official organizational domain'
      ],
      steps: [
        'Disconnect from the internet immediately if a suspicious file was downloaded and stop entering data.',
        'Change passwords on the affected account and any other service reusing that password, then enable MFA.',
        'Contact your bank to freeze cards/accounts and call the emergency cyber hotline (1441 in Thailand).',
        'Preserve screenshots of the email/SMS, URLs, and transaction records for incident reporting.'
      ]
    }
  },
  t2: {
    severityClass: 'critical',
    severityKey: 'threats.severityCritical',
    titleKey: 'threats.t2.title',
    overviewKey: 'threats.t2.desc',
    th: {
      scenario:
        'พนักงานเปิดไฟล์ใบแจ้งหนี้ปลอม (.zip/.exe) ที่แนบมากับอีเมล ภายในไม่กี่นาทีไฟล์เอกสารและฐานข้อมูลทั้งหมดในเครื่องและไดรฟ์เครือข่ายถูกเปลี่ยนนามสกุลและเข้ารหัส พร้อมขึ้นหน้าจอเรียกค่าไถ่เป็นสกุลเงินดิจิทัล',
      signs: [
        'ไฟล์เอกสารและรูปภาพเปิดไม่ได้ และมีนามสกุลแปลกๆ ต่อท้าย เช่น .locked หรือ .enc',
        'ปรากฏไฟล์ข้อความแจ้งเตือน เช่น README_DECRYPT.txt บนหน้าจอ Desktop หรือโฟลเดอร์ต่างๆ',
        'ซีพียูและดิสก์ทำงานหนักผิดปกติในขณะที่ไม่ได้เปิดโปรแกรมหนัก',
        'โปรแกรมแอนตี้ไวรัสหรือระบบสำรองข้อมูล (Shadow Copy) ถูกปิดการทำงานโดยไม่ทราบสาเหตุ'
      ],
      steps: [
        'ตัดการเชื่อมต่อเครือข่ายทันที (ถอดสาย LAN / ปิด Wi-Fi) เพื่อหยุดการแพร่กระจายไปยังเครื่องอื่น',
        'อย่าเพิ่งจ่ายค่าไถ่ เพราะไม่มีหลักประกันว่าจะได้ไฟล์คืน และอาจตกเป็นเป้าหมายซ้ำ',
        'ถ่ายภาพข้อความเรียกค่าไถ่และบันทึกชนิดไฟล์ที่ถูกเข้ารหัส เพื่อตรวจสอบตัวถอดรหัสจากโครงการ No More Ransom',
        'ล้างระบบและกู้คืนข้อมูลจากชุดสำรอง (Offline Backup) ที่สะอาด พร้อมแจ้ง ThaiCERT หรือทีม IT'
      ]
    },
    en: {
      scenario:
        'An employee opens a spoofed invoice attachment (.zip/.exe). Within minutes, local files and shared network drives are encrypted with unknown extensions, accompanied by a ransom note demanding cryptocurrency.',
      signs: [
        'Documents and photos suddenly fail to open and display strange extensions like .locked or .enc',
        'Ransom instruction files (e.g., README_DECRYPT.txt) appear across folders and desktop',
        'Unusually high CPU and disk I/O spikes with no heavy applications running',
        'Antivirus tools or Windows Volume Shadow Copies are unexpectedly disabled'
      ],
      steps: [
        'Isolate the infected device immediately (unplug Ethernet / turn off Wi-Fi) to halt lateral spread.',
        'Do not rush to pay the ransom—decryption is never guaranteed and encourages repeat targeting.',
        'Document the ransom note and encrypted file samples, then check the No More Ransom project for decryptors.',
        'Wipe and rebuild the machine cleanly, restore from verified offline backups, and notify IT / ThaiCERT.'
      ]
    }
  },
  t3: {
    severityClass: 'high',
    severityKey: 'threats.severityHigh',
    titleKey: 'threats.t3.title',
    overviewKey: 'threats.t3.desc',
    th: {
      scenario:
        'แก๊งคอลเซ็นเตอร์โทรแอบอ้างเป็นเจ้าหน้าที่ตำรวจหรือฝ่ายไอทีองค์กร แจ้งว่าคุณพัวพันคดีฟอกเงินหรือระบบมีปัญหา โดยห้ามวางสายและห้ามบอกคนรอบข้าง แล้วหลอกให้โหลดแอปควบคุมหน้าจอระยะไกลหรือโอนเงินตรวจสอบ',
      signs: [
        'สร้างความกลัว ความตื่นตระหนก หรือเสนอผลประโยชน์สูงเกินจริง',
        'พยายามแยกคุณออกจากคนรอบข้าง เช่น สั่งห้ามปรึกษาครอบครัวหรือเพื่อนร่วมงาน',
        'ขอให้ติดตั้งแอป Remote Control (เช่น AnyDesk/TeamViewer) หรือวิดีโอคอลโชว์เอกสารสำคัญ',
        'เร่งให้โอนเงินเข้าบัญชีชื่อบุคคลธรรมดาเพื่อ "ตรวจสอบความบริสุทธิ์"'
      ],
      steps: [
        'วางสายทันที ไม่ต้องเกรงใจ และอย่าโอนเงินหรือให้รหัสใดๆ เด็ดขาด',
        'ตรวจสอบกลับไปยังหน่วยงานต้นสังกัดผ่านเบอร์โทรศัพท์ทางการที่ค้นหาด้วยตนเอง',
        'หากเผลอติดตั้งแอปควบคุมเครื่อง ให้ปิดเน็ต เปิด Airplane Mode และถอนการติดตั้งทันที',
        'แจ้งสายด่วนตำรวจไซเบอร์ 1441 เพื่ออายัดบัญชีปลายทางและแจ้งความดำเนินคดี'
      ]
    },
    en: {
      scenario:
        'A caller impersonates law enforcement or corporate IT support, claiming your identity is tied to a criminal case or urgent breach. They pressure you not to hang up or tell anyone while instructing you to install remote-control software or transfer funds.',
      signs: [
        'High-pressure tactics relying on fear, authority, urgency, or too-good-to-be-true rewards',
        'Attempts to isolate you by insisting you keep the conversation secret',
        'Requests to install remote-access tools or share ID cards/OTPs over video call',
        'Instructions to transfer money to a personal account for "verification"'
      ],
      steps: [
        'Hang up immediately—never transfer money or share sensitive codes under phone pressure.',
        'Independently verify the claim using an official phone number from the agency or company website.',
        'If remote software was installed, enable Airplane Mode immediately and uninstall the app.',
        'Report the incident to authorities (hotline 1441 in Thailand) and alert your bank immediately.'
      ]
    }
  },
  t4: {
    severityClass: 'medium',
    severityKey: 'threats.severityMedium',
    titleKey: 'threats.t4.title',
    overviewKey: 'threats.t4.desc',
    th: {
      scenario:
        'ร้านค้าออนไลน์ในช่วงโปรโมชันใหญ่ถูกเครือข่ายบอตส่งคำขอ HTTP เข้าหน้าเว็บหลักหลายแสนครั้งต่อวินาที ทำให้เซิร์ฟเวอร์ใช้ทรัพยากรเต็ม 100% ลูกค้าจริงไม่สามารถเข้าซื้อสินค้าได้ และบางครั้งถูกใช้เป็นฉากบังหน้าเพื่อซ่อนการเจาะระบบอื่น',
      signs: [
        'เว็บไซต์หรือ API ตอบสนองช้ามากผิดปกติ หรือขึ้นข้อผิดพลาด 502 / 503 / 504 ต่อเนื่อง',
        'ปริมาณทราฟฟิกพุ่งสูงผิดปกติจากกลุ่ม IP เดิมๆ หรือจากประเทศที่ไม่ได้ให้บริการ',
        'แบนด์วิดท์เครือข่ายและ CPU/RAM ของเว็บเซิร์ฟเวอร์พุ่งเต็มเพดานอย่างกะทันหัน',
        'พบคำขอซ้ำๆ ไปยัง Endpoint เดิม (เช่น หน้าค้นหาหรือหน้าล็อกอิน) ในอัตราสูงมาก'
      ],
      steps: [
        'เปิดโหมดป้องกันการโจมตี (Under Attack Mode) บน CDN / WAF และเปิด Rate Limiting ทันที',
        'วิเคราะห์ Log เพื่อจำแนกและบล็อกกลุ่ม IP, ASN หรือ User-Agent ที่ผิดปกติ',
        'ประสานงานกับผู้ให้บริการ Hosting / ISP เพื่อเปิดระบบ Traffic Scrubbing',
        'ตรวจสอบระบบหลังบ้านควบคู่กัน เพื่อให้มั่นใจว่าไม่ได้มีการแอบเจาะข้อมูลระหว่างเกิด DDoS'
      ]
    },
    en: {
      scenario:
        'During a major online sale, a botnet floods an e-commerce site with hundreds of thousands of HTTP requests per second, exhausting server resources so real customers face outages—sometimes used as a smokescreen for another intrusion.',
      signs: [
        'Severe website or API slowdowns accompanied by persistent 502 / 503 / 504 errors',
        'Sudden unnatural traffic spikes from repetitive IP ranges or unexpected regions',
        'Network bandwidth, CPU, or connection pools hitting 100% saturation abruptly',
        'Massive repetitive hits targeting expensive endpoints like search or login pages'
      ],
      steps: [
        'Activate DDoS mitigation ("Under Attack Mode") on your CDN/WAF and enforce strict rate limits.',
        'Inspect real-time access logs to block abusive IP ranges, ASNs, or anomalous request signatures.',
        'Coordinate with your hosting provider or ISP to route traffic through scrubbing centers.',
        'Audit security logs simultaneously to ensure no secondary breach occurred during the distraction.'
      ]
    }
  },
  t5: {
    severityClass: 'high',
    severityKey: 'threats.severityHigh',
    titleKey: 'threats.t5.title',
    overviewKey: 'threats.t5.desc',
    th: {
      scenario:
        'ผู้ใช้งานเชื่อมต่อ Wi-Fi ฟรีชื่อ "Free_Airport_WiFi" ที่ผู้โจมตีตั้งจุดกระจายสัญญาณปลอม (Evil Twin) ไว้ เมื่อผู้ใช้เข้าเว็บที่ไม่เข้ารหัสหรือกดข้ามคำเตือนใบรับรอง SSL ข้อมูลล็อกอินและคุกกี้เซสชันจะถูกดักจับไปทั้งหมด',
      signs: [
        'เบราว์เซอร์แจ้งเตือน "Your connection is not private" หรือใบรับรอง SSL ไม่ถูกต้องบนเว็บปกติ',
        'แถบที่อยู่เว็บไซต์เปลี่ยนจาก https:// เป็น http:// โดยไม่ทราบสาเหตุ',
        'พบชื่อ Wi-Fi สาธารณะที่ซ้ำกันหรือคล้ายของสถานที่จริงแต่ไม่มีรหัสผ่าน',
        'ถูกเด้งออกจากบัญชีโซเชียลหรืออีเมลบ่อยผิดปกติหลังใช้เครือข่ายสาธารณะ'
      ],
      steps: [
        'ตัดการเชื่อมต่อจาก Wi-Fi ที่น่าสงสัยทันที และเปลี่ยนไปใช้เครือข่ายมือถือ (4G/5G) แทน',
        'กดออกจากระบบทุกอุปกรณ์ (Log out of all sessions) ในบัญชีที่เพิ่งใช้งานไป',
        'เปลี่ยนรหัสผ่านบัญชีสำคัญและตรวจสอบประวัติการเข้าสู่ระบบ (Login Activity)',
        'ลบโปรไฟล์ Wi-Fi นั้นออกจากอุปกรณ์และปิดการเชื่อมต่อ Wi-Fi อัตโนมัติ (Auto-Join)'
      ]
    },
    en: {
      scenario:
        'A traveler connects to a rogue "Free_Airport_WiFi" hotspot (Evil Twin). Whenever they visit unencrypted pages or bypass SSL certificate warnings, login credentials and session cookies are silently captured.',
      signs: [
        'Browser warnings like "Your connection is not private" or invalid SSL certificates on trusted sites',
        'URLs unexpectedly downgraded from https:// to http://',
        'Duplicate or open public Wi-Fi SSIDs mimicking a venue name without authentication',
        'Unexpected session sign-outs or suspicious login alerts right after using public Wi-Fi'
      ],
      steps: [
        'Disconnect from the suspicious Wi-Fi network immediately and switch to cellular data.',
        'Revoke active sessions ("Log out of all devices") for any accounts accessed on that network.',
        'Rotate passwords for affected accounts and review recent login activity logs.',
        'Forget the Wi-Fi network on your device and disable Auto-Join for open hotspots.'
      ]
    }
  },
  t6: {
    severityClass: 'critical',
    severityKey: 'threats.severityCritical',
    titleKey: 'threats.t6.title',
    overviewKey: 'threats.t6.desc',
    th: {
      scenario:
        'ผู้โจมตีค้นพบช่องฟอร์มค้นหาบนเว็บไซต์ที่ไม่ได้ใช้ Parameterized Query จึงป้อนคำสั่ง SQL Injection เพื่อดึงตารางรายชื่อผู้ใช้และรหัสผ่านทั้งหมดออกจากฐานข้อมูล หรือใช้ช่องโหว่ Zero-Day ในปลั๊กอินที่ยังไม่ได้อัปเดตเพื่อยึดสิทธิ์เซิร์ฟเวอร์',
      signs: [
        'พบคำขอแปลกๆ ใน Web Log ที่มีอักขระอย่าง OR 1=1, UNION SELECT หรือแท็ก <script>',
        'เกิดข้อผิดพลาดของฐานข้อมูล (SQL Syntax Error) แสดงผลออกมาบนหน้าเว็บ',
        'พบไฟล์สคริปต์แปลกปลอม (Web Shell) หรือบัญชีผู้ดูแลระบบใหม่ที่ทีมงานไม่ได้สร้าง',
        'มีคำเตือนช่องโหว่เร่งด่วน (CVE) ในซอฟต์แวร์หรือไลบรารีที่ระบบกำลังใช้งานอยู่'
      ],
      steps: [
        'จำกัดสิทธิ์หรือนำระบบส่วนที่พบช่องโหว่ออฟไลน์ชั่วคราว และเปิดกฎป้องกันบน WAF (Virtual Patching)',
        'อัปเดตแพตช์ความปลอดภัยล่าสุด หรือแก้ไขโค้ดให้ใช้ Prepared Statements และการกรอง Output (Escaping)',
        'เปลี่ยนรหัสผ่านฐานข้อมูล API Keys และ Secret Tokens ทั้งหมดที่อาจรั่วไหล',
        'ตรวจสอบ Audit Log เพื่อประเมินขอบเขตข้อมูลที่ได้รับผลกระทบ และแจ้งผู้เกี่ยวข้องตามกฎหมาย PDPA / พ.ร.บ.ไซเบอร์'
      ]
    },
    en: {
      scenario:
        'An attacker discovers a search input lacking parameterized queries and injects SQL payloads to dump user tables, or exploits an unpatched Zero-Day flaw in a third-party plugin to gain remote code execution on the server.',
      signs: [
        'Suspicious web logs containing payloads like OR 1=1, UNION SELECT, or <script> tags',
        'Raw database errors or stack traces unexpectedly visible in HTTP responses',
        'Unrecognized script files (web shells) or unauthorized admin accounts appearing on the server',
        'Critical CVE advisories affecting libraries, plugins, or frameworks running in production'
      ],
      steps: [
        'Contain the affected service immediately and deploy WAF rules (virtual patching) to block exploits.',
        'Apply vendor security patches or fix code using parameterized queries and strict output encoding.',
        'Rotate all database credentials, API keys, JWT secrets, and service tokens that may be exposed.',
        'Perform forensic log analysis to scope impact and fulfill regulatory breach notification duties.'
      ]
    }
  }
};

/* =========================================
   2. Phishing Simulation Quiz Data (4 Cases)
   ========================================= */
const phishingQuestions = [
  {
    id: 'q1',
    answer: 'phishing',
    th: {
      channel: 'SMS',
      sender: 'จาก: K-Alert-Verify',
      subject: 'แจ้งเตือนด่วน: บัญชีของคุณจะถูกระงับ',
      content:
        'ตรวจพบการใช้งานผิดปกติในบัญชีของคุณ กรุณายืนยันตัวตนภายใน 15 นาที มิฉะนั้นบัญชีจะถูกระงับถาวร คลิกลิงก์ด้านล่างเพื่อยืนยัน OTP:',
      link: 'http://kbank-th-secure-login.xyz/verify-otp',
      explanation:
        'จุดสังเกต: เป็นมิจฉาชีพ! ลิงก์ใช้โปรโตคอล http:// และโดเมนแปลก (.xyz) ไม่ใช่โดเมนทางการของธนาคาร อีกทั้งยังใช้คำข่มขู่เร่งรัดเวลา 15 นาทีและหลอกให้กรอก OTP'
    },
    en: {
      channel: 'SMS',
      sender: 'From: Bank-Alert-Verify',
      subject: 'URGENT: Your account will be suspended',
      content:
        'Unusual activity was detected on your account. Verify your identity within 15 minutes or your account will be permanently locked. Confirm OTP below:',
      link: 'http://secure-bank-verify-login.xyz/confirm-otp',
      explanation:
        'Red Flags: Phishing! Uses unsecured http:// and an unofficial .xyz domain, creates extreme 15-minute panic, and asks for your OTP via a link.'
    }
  },
  {
    id: 'q2',
    answer: 'legit',
    th: {
      channel: 'EMAIL',
      sender: 'จาก: security@github.com',
      subject: 'แจ้งเตือนการเปิดใช้งาน 2FA สำเร็จแล้ว',
      content:
        'คุณได้เปิดใช้งานการยืนยันตัวตนแบบสองขั้นตอน (2FA) ให้กับบัญชีของคุณเรียบร้อยแล้ว หากคุณไม่ได้เป็นผู้ดำเนินการ กรุณาเข้าเว็บไซต์ github.com ด้วยตนเองเพื่อตรวจสอบการตั้งค่าความปลอดภัย (อีเมลนี้ไม่มีลิงก์ให้กรอกรหัสผ่าน)',
      link: 'https://github.com/settings/security',
      explanation:
        'จุดสังเกต: เป็นข้อความจริง! ส่งจากโดเมนทางการ (github.com) ใช้ HTTPS ถูกต้อง ไม่มีการขอรหัสผ่านหรือ OTP และแนะนำให้ผู้ใช้เข้าไปตรวจสอบที่หน้าตั้งค่าทางการด้วยตนเอง'
    },
    en: {
      channel: 'EMAIL',
      sender: 'From: security@github.com',
      subject: 'Two-factor authentication enabled on your account',
      content:
        'You have successfully enabled two-factor authentication (2FA). If you did not perform this change, please go directly to github.com to review your security settings. We will never ask for your password.',
      link: 'https://github.com/settings/security',
      explanation:
        'Key Clues: Legitimate! Sent from the verified official domain (github.com), uses HTTPS, does not request credentials/OTP, and directs you to official security settings.'
    }
  },
  {
    id: 'q3',
    answer: 'phishing',
    th: {
      channel: 'SMS',
      sender: 'จาก: +66 98-XXX-XXXX',
      subject: 'พัสดุของคุณไม่สามารถจัดส่งได้',
      content:
        'พัสดุหมายเลข TH882910 ที่อยู่ไม่ชัดเจน กรุณาอัปเดตที่อยู่และชำระค่าธรรมเนียมจัดส่งซ้ำ 35 บาท ผ่านลิงก์ด้านล่างภายในวันนี้:',
      link: 'https://thailandpost-track-fee.top/pay?id=882910',
      explanation:
        'จุดสังเกต: เป็นมิจฉาชีพ! ส่งมาจากเบอร์โทรศัพท์ส่วนตัว (ไม่ใช่ชื่อผู้ส่งทางการ) หลอกให้ชำระค่าธรรมเนียมเล็กน้อยเพื่อขโมยข้อมูลบัตรเครดิต และใช้โดเมนปลอมลงท้ายด้วย .top'
    },
    en: {
      channel: 'SMS',
      sender: 'From: +66 98-XXX-XXXX',
      subject: 'Delivery failed: Incomplete address',
      content:
        'Your parcel #TH882910 could not be delivered due to an incomplete address. Update your details and pay a $1.20 redelivery fee today via the link below:',
      link: 'https://post-delivery-redeliver.top/pay?id=882910',
      explanation:
        'Red Flags: Phishing! Comes from a random personal mobile number, uses a tiny fee to lure your credit card details, and links to a spoofed .top domain.'
    }
  },
  {
    id: 'q4',
    answer: 'phishing',
    th: {
      channel: 'EMAIL',
      sender: 'จาก: hr-payroll@micros0ft-corp-support.com',
      subject: 'สำคัญ: อัปเดตเอกสารโบนัสประจำปี 2026',
      content:
        'เรียนพนักงานทุกท่าน กรุณาล็อกอินด้วยอีเมลและรหัสผ่านบริษัทเพื่อดาวน์โหลดไฟล์แจ้งปรับเงินเดือนประจำปีก่อนเวลา 17:00 น. วันนี้',
      link: 'https://login.micros0ft-corp-support.com/payroll-2026',
      explanation:
        'จุดสังเกต: เป็นมิจฉาชีพ! สังเกตชื่อโดเมน "micros0ft" ใช้เลขศูนย์ (0) แทนตัวอักษร "o" (Typosquatting) และใช้เรื่องโบนัส/เงินเดือนล่อใจให้รีบกรอกรหัสผ่านบริษัท'
    },
    en: {
      channel: 'EMAIL',
      sender: 'From: hr-payroll@micros0ft-corp-support.com',
      subject: 'Important: 2026 Annual Bonus Statement Ready',
      content:
        'Dear employee, please sign in with your corporate email and password to download your updated compensation statement before 5:00 PM today.',
      link: 'https://login.micros0ft-corp-support.com/payroll-2026',
      explanation:
        'Red Flags: Phishing! Notice the typosquatted domain "micros0ft" using a zero (0) instead of "o", paired with a high-curiosity payroll lure and same-day deadline.'
    }
  }
];

/* =========================================
   3. 10-Question Cyber Security Knowledge Exam
   (Directly based on CyberShield website content)
   ========================================= */
const knowledgeExamQuestions = [
  {
    id: 1,
    correctIndex: 2,
    th: {
      topic: 'ภัยคุกคาม: ฟิชชิง (Phishing)',
      question: 'ข้อใดคือสัญญาณเตือนที่ชัดเจนที่สุดของข้อความ Phishing?',
      options: [
        'อีเมลแจ้งเตือนความปลอดภัยจากโดเมนทางการที่ไม่ขอรหัสผ่าน',
        'การแนะนำให้ผู้ใช้เปิดแอปทางการด้วยตนเองเพื่อตรวจสอบการตั้งค่า',
        'ข้อความเร่งรัดให้รีบคลิกลิงก์โดเมนแปลกและกรอกรหัส OTP ภายใน 15 นาที',
        'การแจ้งให้เปิดใช้งาน Passkey หรือ Authenticator App'
      ],
      explanation:
        'มิจฉาชีพฟิชชิงมักสร้างความตื่นตระหนกด้วยเวลาที่จำกัด ใช้โดเมนปลอมหรือสะกดผิด (Typosquatting) และหลอกขอรหัสผ่านหรือ OTP ผ่านลิงก์'
    },
    en: {
      topic: 'Threat: Phishing',
      question: 'Which of the following is the clearest red flag of a Phishing message?',
      options: [
        'A security alert from an official domain that does not ask for your password',
        'Advice telling you to open the official app directly to review settings',
        'An urgent message forcing you to click an unfamiliar domain and enter an OTP within 15 minutes',
        'A prompt recommending Passkeys or an Authenticator app'
      ],
      explanation:
        'Phishing attacks rely on artificial urgency, lookalike or unofficial domains, and luring victims into submitting passwords or OTPs through a link.'
    }
  },
  {
    id: 2,
    correctIndex: 0,
    th: {
      topic: 'ภัยคุกคาม: แรนซัมแวร์ (Ransomware)',
      question: 'หากพบว่าคอมพิวเตอร์ติด Ransomware และไฟล์เริ่มถูกเข้ารหัส ขั้นตอนแรกที่ควรทำทันทีคือข้อใด?',
      options: [
        'ตัดการเชื่อมต่อเครือข่ายทันที (ถอดสาย LAN / ปิด Wi-Fi) เพื่อหยุดการแพร่กระจาย',
        'รีบโอนเงินค่าไถ่ให้ผู้โจมตีภายใน 1 ชั่วโมงเพื่อให้ได้ไฟล์คืน',
        'ส่งไฟล์ที่ถูกเข้ารหัสไปให้เพื่อนร่วมงานช่วยเปิดดูทางอีเมล',
        'ปิดโปรแกรมแอนตี้ไวรัสแล้วรีสตาร์ทเครื่องซ้ำหลายครั้ง'
      ],
      explanation:
        'การแยกเครื่องออกจากเครือข่ายทันทีช่วยยับยั้งไม่ให้ Ransomware แพร่กระจายไปยังไดรฟ์แชร์และเครื่องอื่นในองค์กร และไม่ควรรีบจ่ายค่าไถ่เพราะไม่มีหลักประกันว่าจะได้ข้อมูลคืน'
    },
    en: {
      topic: 'Threat: Ransomware',
      question: 'If a computer is hit by Ransomware and files begin getting encrypted, what should you do FIRST?',
      options: [
        'Disconnect from the network immediately (unplug Ethernet / turn off Wi-Fi) to stop lateral spread',
        'Pay the ransom immediately within one hour to guarantee recovery',
        'Email the encrypted files to coworkers to see if they can open them',
        'Disable antivirus software and reboot repeatedly'
      ],
      explanation:
        'Immediately isolating the infected machine stops ransomware from spreading across shared network drives and other systems. Paying a ransom never guarantees file recovery.'
    }
  },
  {
    id: 3,
    correctIndex: 1,
    th: {
      topic: 'ภัยคุกคาม: วิศวกรรมสังคม (Social Engineering)',
      question: 'หากมีคนโทรแอบอ้างเป็นเจ้าหน้าที่ตำรวจหรือฝ่ายไอที สั่งห้ามวางสายและให้โหลดแอปควบคุมหน้าจอ ควรรับมืออย่างไร?',
      options: [
        'ทำตามคำสั่งเพราะผู้โทรแจ้งชื่อและข้อมูลส่วนตัวบางส่วนของเราถูก',
        'วางสายทันที แล้วตรวจสอบกลับไปยังหน่วยงานผ่านเบอร์ทางการที่ค้นหาเอง',
        'โอนเงินจำนวนเล็กน้อยไปก่อนเพื่อแสดงความบริสุทธิ์ใจ',
        'เปิดวิดีโอคอลให้ดูบัตรประชาชนเพื่อยืนยันตัวตน'
      ],
      explanation:
        'วิศวกรรมสังคมใช้ความกลัวและพยายามแยกเหยื่อจากคนรอบข้าง วิธีรับมือที่ถูกต้องคือวางสายทันที ไม่ติดตั้งแอปควบคุมเครื่อง และตรวจสอบผ่านช่องทางทางการแยกต่างหาก'
    },
    en: {
      topic: 'Threat: Social Engineering',
      question: 'Someone calls claiming to be police or IT support, orders you not to hang up, and asks you to install a remote-control app. What should you do?',
      options: [
        'Comply because they know some of your personal details',
        'Hang up immediately and independently verify using an official number you look up yourself',
        'Transfer a small amount of money first to prove your innocence',
        'Show your ID card over video call to confirm your identity'
      ],
      explanation:
        'Social engineers leverage fear, authority, and isolation. Always hang up, never install remote-access apps on demand, and verify through an independent official channel.'
    }
  },
  {
    id: 4,
    correctIndex: 3,
    th: {
      topic: 'ภัยคุกคาม: การโจมตีแบบ DDoS',
      question: 'เทคโนโลยีกลุ่มใดต่อไปนี้ช่วยป้องกันและบรรเทาการโจมตีแบบ DDoS ได้อย่างมีประสิทธิภาพ?',
      options: [
        'การตั้งรหัสผ่านให้ยาวขึ้นเป็น 16 ตัวอักษร',
        'การเปลี่ยนหน้าจอเป็นโหมดมืด (Dark Mode)',
        'การปิดการใช้งาน HTTPS บนเว็บไซต์',
        'การใช้ระบบ CDN, Web Application Firewall (WAF) และการกำหนด Rate Limiting'
      ],
      explanation:
        'DDoS โจมตีด้วยการยิงทราฟฟิกมหาศาลให้เซิร์ฟเวอร์ล่ม จึงต้องใช้ CDN กระจายโหลดร่วมกับ WAF และ Rate Limiting เพื่อกรองคำขอผิดปกติ'
    },
    en: {
      topic: 'Threat: DDoS Attacks',
      question: 'Which set of defenses effectively mitigates Distributed Denial-of-Service (DDoS) attacks?',
      options: [
        'Increasing admin password length to 16 characters',
        'Switching the website interface to Dark Mode',
        'Disabling HTTPS encryption on the web server',
        'Deploying a CDN, Web Application Firewall (WAF), and Rate Limiting'
      ],
      explanation:
        'Because DDoS floods servers with massive botnet traffic, CDNs, WAF rules, and adaptive rate limiting absorb and filter malicious requests before they overwhelm origins.'
    }
  },
  {
    id: 5,
    correctIndex: 1,
    th: {
      topic: 'ภัยคุกคาม: การดักจับกลางทาง (MITM)',
      question: 'เมื่อจำเป็นต้องใช้งานอินเทอร์เน็ตผ่าน Wi-Fi สาธารณะ วิธีใดช่วยป้องกันการดักจับข้อมูล (MITM) ได้ดีที่สุด?',
      options: [
        'กดข้ามคำเตือนใบรับรอง SSL เพื่อให้เข้าเว็บได้เร็วขึ้น',
        'ใช้งานเฉพาะเว็บไซต์ HTTPS และเชื่อมต่อผ่าน VPN ที่น่าเชื่อถือ',
        'ใช้รหัสผ่านเดียวกันทุกเว็บจะได้ไม่ต้องพิมพ์หลายรอบ',
        'เปิดการเชื่อมต่อ Wi-Fi อัตโนมัติ (Auto-Join) ไว้ตลอดเวลา'
      ],
      explanation:
        'การเข้ารหัสด้วย HTTPS ร่วมกับ VPN ช่วยป้องกันไม่ให้ผู้โจมตีที่ดักฟังบนเครือข่าย Wi-Fi สาธารณะสามารถอ่านหรือแก้ไขข้อมูลระหว่างทางได้'
    },
    en: {
      topic: 'Threat: Man-in-the-Middle (MITM)',
      question: 'When connecting to public Wi-Fi, what is the best way to protect against Man-in-the-Middle (MITM) interception?',
      options: [
        'Click through SSL certificate warnings to load pages faster',
        'Use HTTPS websites exclusively and connect through a trusted VPN',
        'Reuse the same password so you type less on public networks',
        'Keep Wi-Fi Auto-Join enabled for all open hotspots'
      ],
      explanation:
        'Enforcing HTTPS along with a reputable VPN encrypts traffic end-to-end, stopping eavesdroppers on rogue or open Wi-Fi hotspots from reading or altering your data.'
    }
  },
  {
    id: 6,
    correctIndex: 0,
    th: {
      topic: 'ภัยคุกคาม: Zero-Day & Injection',
      question: 'สำหรับนักพัฒนาเว็บ วิธีใดเป็นแนวทางหลักในการป้องกันช่องโหว่ SQL Injection?',
      options: [
        'ใช้ Parameterized Queries / Prepared Statements และตรวจสอบกรองอินพุตเสมอ',
        'ซ่อนชื่อปุ่มบนหน้าเว็บด้วย CSS',
        'เปลี่ยนชื่อไฟล์ HTML เป็นตัวพิมพ์ใหญ่ทั้งหมด',
        'ปิดระบบบันทึก Log เพื่อไม่ให้มีข้อมูลเก็บไว้'
      ],
      explanation:
        'การใช้ Parameterized Queries (Prepared Statements) แยกคำสั่ง SQL ออกจากข้อมูลที่ผู้ใช้ป้อนอย่างชัดเจน ร่วมกับการกรองอินพุตและการทำ Code Audit เป็นวิธีป้องกัน SQL Injection ที่ได้มาตรฐาน'
    },
    en: {
      topic: 'Threat: Zero-Day & Injection',
      question: 'For web developers, what is the primary defense against SQL Injection vulnerabilities?',
      options: [
        'Using Parameterized Queries / Prepared Statements and strict input validation',
        'Hiding form buttons with CSS rules',
        'Renaming HTML files to uppercase',
        'Disabling server audit logs completely'
      ],
      explanation:
        'Parameterized queries (prepared statements) strictly separate SQL logic from user-supplied data, preventing injected payloads from executing as database commands.'
    }
  },
  {
    id: 7,
    correctIndex: 2,
    th: {
      topic: 'หลักการป้องกัน: CIA Triad',
      question: 'ในหลักการ CIA Triad ตัวอักษร "I" (Integrity) หมายถึงอะไร?',
      options: [
        'การทำให้ระบบเปิดใช้งานได้ตลอด 24 ชั่วโมงโดยไม่ล่ม',
        'การซ่อนข้อมูลไม่ให้ผู้ที่ไม่มีสิทธิ์มองเห็นได้',
        'ความถูกต้องครบถ้วนของข้อมูล ป้องกันไม่ให้ถูกแก้ไขหรือปลอมแปลงโดยไม่ได้รับอนุญาต',
        'การเชื่อมต่ออินเทอร์เน็ตความเร็วสูงภายในองค์กร'
      ],
      explanation:
        'Integrity (ความถูกต้องครบถ้วน) คือการรับรองว่าข้อมูลไม่ถูกดัดแปลงโดยไม่ได้รับอนุญาต โดยมักใช้ค่าแฮช (Hashing), ลายเซ็นดิจิทัล และ Audit Logs ในการตรวจสอบ'
    },
    en: {
      topic: 'Core Pillars: CIA Triad',
      question: 'In the CIA Triad, what does the letter "I" (Integrity) represent?',
      options: [
        'Ensuring systems stay online 24/7 without downtime',
        'Keeping secrets hidden from unauthorized viewers',
        'Protecting data accuracy and completeness from unauthorized alteration or tampering',
        'Providing high-speed internet bandwidth across an office'
      ],
      explanation:
        'Integrity guarantees that data remains accurate and unaltered by unauthorized parties, typically enforced via cryptographic hashing, digital signatures, and audit logs.'
    }
  },
  {
    id: 8,
    correctIndex: 1,
    th: {
      topic: 'หลักการป้องกัน: Zero Trust Model',
      question: 'หัวใจสำคัญของแนวคิด Zero Trust คือข้อใด?',
      options: [
        'ไว้วางใจทุกอุปกรณ์ที่เชื่อมต่ออยู่ภายใน Wi-Fi ของบริษัทโดยอัตโนมัติ',
        'ไม่ไว้วางใจโดยอัตโนมัติ ตรวจสอบตัวตน อุปกรณ์ และให้สิทธิ์น้อยที่สุด (Least Privilege) ทุกครั้ง',
        'ยกเลิกการใช้รหัสผ่านและการยืนยันตัวตนเพื่อความสะดวกของพนักงาน',
        'อนุญาตให้พนักงานทุกคนมีสิทธิ์ระดับผู้ดูแลระบบ (Admin)'
      ],
      explanation:
        'Zero Trust ยึดหลัก "Never Trust, Always Verify" โดยตรวจสอบทุกคำขออย่างต่อเนื่องและกำหนดสิทธิ์เฉพาะเท่าที่จำเป็น (Least Privilege)'
    },
    en: {
      topic: 'Core Pillars: Zero Trust Model',
      question: 'What is the core philosophy of the Zero Trust security model?',
      options: [
        'Automatically trust every device connected inside the corporate office network',
        'Never trust implicitly—continuously verify identity, device posture, and enforce Least Privilege',
        'Remove authentication barriers so employees can access resources faster',
        'Grant administrator privileges to all internal team members'
      ],
      explanation:
        'Zero Trust operates on "Never Trust, Always Verify", verifying every user, device, and request with least-privilege access regardless of network location.'
    }
  },
  {
    id: 9,
    correctIndex: 3,
    th: {
      topic: 'แนวทางปฏิบัติ: การสำรองข้อมูล 3-2-1',
      question: 'หลักการสำรองข้อมูลแบบ 3-2-1 หมายถึงข้อใด?',
      options: [
        'เปลี่ยนรหัสผ่าน 3 ครั้งทุก 2 เดือน บน 1 อุปกรณ์',
        'ใช้โปรแกรมแอนตี้ไวรัส 3 ตัว ไฟร์วอลล์ 2 ตัว และ VPN 1 ตัว',
        'ตั้งรหัสผ่านยาว 3 ตัวพิมพ์ใหญ่ 2 ตัวเลข และ 1 สัญลักษณ์',
        'เก็บข้อมูล 3 ชุด บนสื่อบันทึกต่างกัน 2 ประเภท และเก็บนอกสถานที่/คลาวด์อย่างน้อย 1 ชุด'
      ],
      explanation:
        'กฎ 3-2-1 (3 ชุด, 2 สื่อต่างกัน, 1 ชุดนอกสถานที่หรือคลาวด์) ช่วยให้สามารถกู้คืนข้อมูลได้อย่างปลอดภัยแม้เกิดเหตุแรนซัมแวร์ ไฟไหม้ หรือฮาร์ดแวร์เสียหาย'
    },
    en: {
      topic: 'Best Practices: 3-2-1 Backup Rule',
      question: 'What does the 3-2-1 Backup Rule recommend?',
      options: [
        'Change passwords 3 times every 2 months on 1 device',
        'Install 3 antivirus apps, 2 firewalls, and 1 VPN',
        'Create passwords with 3 uppercase letters, 2 digits, and 1 symbol',
        'Keep 3 copies of data on 2 different media types, with at least 1 copy stored off-site or in the cloud'
      ],
      explanation:
        'The 3-2-1 rule (3 copies, 2 distinct media types, 1 off-site/cloud copy) ensures reliable data recovery after ransomware, theft, or hardware failure.'
    }
  },
  {
    id: 10,
    correctIndex: 0,
    th: {
      topic: 'ช่องทางแจ้งเหตุฉุกเฉิน (ประเทศไทย)',
      question: 'หากตกเป็นเหยื่อหลอกลวงออนไลน์ในประเทศไทยและต้องการแจ้งเหตุหรืออายัดบัญชีม้าด่วนตลอด 24 ชม. ควรโทรสายด่วนหมายเลขใด?',
      options: [
        '1441 — ศูนย์ AOC / ตำรวจไซเบอร์ (บช.สอท.)',
        '1112 — บริการสั่งอาหารด่วน',
        '1150 — สายด่วนร้านอาหาร',
        '1669 — หมายเลขสำหรับกู้ภัยทางการแพทย์เท่านั้น'
      ],
      explanation:
        'สายด่วน 1441 คือศูนย์ปฏิบัติการแก้ไขปัญหาอาชญากรรมออนไลน์ (AOC) / ตำรวจไซเบอร์ (บช.สอท.) ให้บริการแจ้งเหตุและประสานอายัดบัญชีม้าตลอด 24 ชั่วโมง (นอกจากนี้ยังมี ThaiCERT และ 1212 OCC)'
    },
    en: {
      topic: 'Emergency Contacts (Thailand)',
      question: 'In Thailand, which 24/7 hotline should victims call to report online scams and request an emergency bank account freeze?',
      options: [
        '1441 — AOC Center / Cyber Crime Investigation Bureau (CCIB)',
        '1112 — Food delivery hotline',
        '1150 — Restaurant ordering hotline',
        '1669 — Medical emergency ambulance only'
      ],
      explanation:
        'Hotline 1441 connects to Thailand’s Anti-Online Scam Operation Center (AOC) & Cyber Police (CCIB) 24/7 for scam reporting and rapid account freezes (alongside ThaiCERT and 1212 OCC).'
    }
  }
];

/* =========================================
   App State
   ========================================= */
const STORAGE_KEYS = {
  theme: 'cybershield_theme',
  lang: 'cybershield_lang',
  fontSize: 'cybershield_font_size',
  geminiKey: 'cybershield_gemini_api_key',
  geminiModel: 'cybershield_gemini_model'
};

const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';
const RECOMMENDED_GEMINI_MODELS = [
  { id: 'gemini-3.8-flash', label: 'gemini-3.8-flash (Recommended)' },
  { id: 'gemini-flash-latest', label: 'gemini-flash-latest (Latest)' },
  { id: 'gemini-3.7-flash', label: 'gemini-3.7-flash (Stable)' },
  { id: 'gemini-3.6-flash', label: 'gemini-3.6-flash (Stable)' },
  { id: 'gemini-3.5-flash', label: 'gemini-3.5-flash (Stable)' },
  { id: 'gemini-3.5-flash-lite', label: 'gemini-3.5-flash-lite (Fast)' },
  { id: 'gemini-flash-lite-latest', label: 'gemini-flash-lite-latest (Fast)' }
];
const ALLOWED_GEMINI_MODEL_IDS = RECOMMENDED_GEMINI_MODELS.map((m) => m.id);

const FONT_SIZE_MIN = 85;
const FONT_SIZE_MAX = 125;
const FONT_SIZE_DEFAULT = 100;
const FONT_SIZE_STEP = 5;

let currentLang = 'th';
let currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
let currentFontSize = FONT_SIZE_DEFAULT;
let activeThreatId = null;

// Quiz State (Phishing Mini-Game)
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizLastChoice = null;
let quizFinished = false;

// 10-Question Knowledge Exam State
let examIndex = 0;
let examAnswers = [];
let examFinished = false;

// Chat State
let chatSending = false;
let chatInitialized = false;

function t(key) {
  const dict = translations[currentLang] || translations.th;
  return dict[key] || translations.th[key] || key;
}

/* =========================================
   Theme Switcher (Light / Dark)
   ========================================= */
function applyTheme(theme) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  try {
    localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
  } catch (e) {}
  updateThemeLabel();
}

function updateThemeLabel() {
  const themeLabel = document.getElementById('themeLabel');
  if (!themeLabel) return;
  themeLabel.textContent = currentTheme === 'dark' ? t('theme.dark') : t('theme.light');
}

/* =========================================
   Font Size Control (85% - 125%, Root HTML %)
   ========================================= */
function applyFontSize(size) {
  const parsed = parseInt(size, 10);
  const clamped = isNaN(parsed)
    ? FONT_SIZE_DEFAULT
    : Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, parsed));

  currentFontSize = clamped;
  document.documentElement.style.fontSize = `${currentFontSize}%`;
  try {
    localStorage.setItem(STORAGE_KEYS.fontSize, String(currentFontSize));
  } catch (e) {}
  updateFontSizeControls();
}

function updateFontSizeControls() {
  const group = document.getElementById('fontSizeGroup');
  const decBtn = document.getElementById('fontDecreaseBtn');
  const resetBtn = document.getElementById('fontResetBtn');
  const incBtn = document.getElementById('fontIncreaseBtn');

  if (group) {
    group.setAttribute('aria-label', t('font.groupLabel'));
  }

  const decTip = `${t('font.decrease')} (${currentFontSize}%)`;
  const resetTip = `${t('font.reset')} (${t('font.current')}: ${currentFontSize}%)`;
  const incTip = `${t('font.increase')} (${currentFontSize}%)`;

  if (decBtn) {
    decBtn.disabled = currentFontSize <= FONT_SIZE_MIN;
    decBtn.setAttribute('data-tooltip', decTip);
    decBtn.setAttribute('aria-label', decTip);
  }
  if (resetBtn) {
    resetBtn.classList.toggle('is-default', currentFontSize === FONT_SIZE_DEFAULT);
    resetBtn.setAttribute('data-tooltip', resetTip);
    resetBtn.setAttribute('aria-label', resetTip);
  }
  if (incBtn) {
    incBtn.disabled = currentFontSize >= FONT_SIZE_MAX;
    incBtn.setAttribute('data-tooltip', incTip);
    incBtn.setAttribute('aria-label', incTip);
  }
}

/* =========================================
   Language Switcher (TH / EN)
   ========================================= */
function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'th';
  document.documentElement.setAttribute('lang', currentLang);
  try {
    localStorage.setItem(STORAGE_KEYS.lang, currentLang);
  } catch (e) {}

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key === 'theme.dark' || key === 'theme.light') return;
    const translated = t(key);
    if (el.tagName === 'TITLE') {
      document.title = translated;
    } else {
      el.textContent = translated;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    el.setAttribute('title', t(key));
    el.setAttribute('aria-label', t(key));
  });

  document.querySelectorAll('[data-lang-badge]').forEach((badge) => {
    badge.classList.toggle('active', badge.getAttribute('data-lang-badge') === currentLang);
  });

  updateThemeLabel();
  updateFontSizeControls();
  updatePasswordVisibilityLabel();
  updateApiKeyVisibilityLabel();
  updateChatModeIndicator();
  evaluatePassword();
  updateReadinessScore();
  renderQuiz();
  renderExam();

  if (activeThreatId) {
    renderThreatModalContent(activeThreatId);
  }

  // Update welcome bot message if present
  const welcomeEl = document.querySelector('[data-chat-welcome="true"]');
  if (welcomeEl) {
    welcomeEl.innerHTML = formatSafeChatMarkdown(t('chat.welcome'));
  }
}

/* =========================================
   Threat Detail Modal Controller
   ========================================= */
const threatModal = document.getElementById('threatModal');
const modalSeverity = document.getElementById('modalSeverity');
const modalTitle = document.getElementById('modalTitle');
const modalOverview = document.getElementById('modalOverview');
const modalScenario = document.getElementById('modalScenario');
const modalSigns = document.getElementById('modalSigns');
const modalSteps = document.getElementById('modalSteps');

function renderThreatModalContent(threatId) {
  const item = threatDetails[threatId];
  if (!item) return;
  const localized = item[currentLang] || item.th;

  modalSeverity.className = `severity-badge ${item.severityClass}`;
  modalSeverity.textContent = t(item.severityKey);
  modalTitle.textContent = t(item.titleKey);
  modalOverview.textContent = t(item.overviewKey);
  modalScenario.textContent = localized.scenario;

  modalSigns.innerHTML = '';
  localized.signs.forEach((sign) => {
    const li = document.createElement('li');
    li.textContent = sign;
    modalSigns.appendChild(li);
  });

  modalSteps.innerHTML = '';
  localized.steps.forEach((step) => {
    const li = document.createElement('li');
    li.textContent = step;
    modalSteps.appendChild(li);
  });
}

function openThreatModal(threatId) {
  if (!threatModal || !threatDetails[threatId]) return;
  activeThreatId = threatId;
  renderThreatModalContent(threatId);
  threatModal.hidden = false;
  document.body.classList.add('modal-open');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.focus();
}

function closeThreatModal() {
  if (!threatModal || threatModal.hidden) return;
  threatModal.hidden = true;
  document.body.classList.remove('modal-open');
  const prevId = activeThreatId;
  activeThreatId = null;
  if (prevId) {
    const card = document.querySelector(`.threat-card[data-threat-id="${prevId}"]`);
    if (card) card.focus();
  }
}

/* =========================================
   Password Strength Analyzer
   ========================================= */
const pwInput = document.getElementById('passwordInput');
const togglePwBtn = document.getElementById('togglePwVisibility');
const strengthText = document.getElementById('strengthText');
const entropyText = document.getElementById('entropyText');
const bars = [
  document.getElementById('bar1'),
  document.getElementById('bar2'),
  document.getElementById('bar3'),
  document.getElementById('bar4')
];
const criteriaEls = {
  len: document.getElementById('crit-len'),
  upper: document.getElementById('crit-upper'),
  lower: document.getElementById('crit-lower'),
  num: document.getElementById('crit-num'),
  sym: document.getElementById('crit-sym')
};

function updatePasswordVisibilityLabel() {
  if (!pwInput || !togglePwBtn) return;
  const isHidden = pwInput.type === 'password';
  togglePwBtn.textContent = isHidden ? t('tools.pw.show') : t('tools.pw.hide');
}

function evaluatePassword() {
  if (!pwInput) return;
  const val = pwInput.value;

  const checks = {
    len: val.length >= 12,
    upper: /[A-Z]/.test(val),
    lower: /[a-z]/.test(val),
    num: /[0-9]/.test(val),
    sym: /[^A-Za-z0-9]/.test(val)
  };

  Object.keys(checks).forEach((k) => {
    if (criteriaEls[k]) criteriaEls[k].classList.toggle('met', checks[k]);
  });

  bars.forEach((b) => {
    if (b) b.className = 'bar';
  });

  if (!val) {
    strengthText.textContent = t('tools.pw.empty');
    entropyText.textContent = '0 bits';
    return;
  }

  let pool = 0;
  if (checks.lower) pool += 26;
  if (checks.upper) pool += 26;
  if (checks.num) pool += 10;
  if (checks.sym) pool += 32;
  const entropy = pool > 0 ? Math.round(val.length * Math.log2(pool)) : 0;
  entropyText.textContent = `${entropy} bits`;

  const metCount = Object.values(checks).filter(Boolean).length;
  let level = 1;
  if (val.length >= 12 && metCount >= 5 && entropy >= 70) {
    level = 4;
  } else if (val.length >= 10 && metCount >= 4 && entropy >= 50) {
    level = 3;
  } else if (val.length >= 8 && metCount >= 3) {
    level = 2;
  }

  for (let i = 0; i < level; i++) {
    if (bars[i]) bars[i].classList.add(`lvl-${level}`);
  }

  const labels = {
    1: t('tools.pw.weak'),
    2: t('tools.pw.fair'),
    3: t('tools.pw.good'),
    4: t('tools.pw.strong')
  };
  strengthText.textContent = labels[level];
}

/* =========================================
   Secure Password Generator (CSPRNG)
   ========================================= */
const genOutput = document.getElementById('generatedPassword');
const genLength = document.getElementById('genLength');
const genLengthVal = document.getElementById('genLengthVal');
const optUpper = document.getElementById('optUpper');
const optLower = document.getElementById('optLower');
const optNumbers = document.getElementById('optNumbers');
const optSymbols = document.getElementById('optSymbols');
const copyPasswordBtn = document.getElementById('copyPasswordBtn');
const generateBtn = document.getElementById('generateBtn');
const testGeneratedBtn = document.getElementById('testGeneratedBtn');

const CHARSETS = {
  upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
  lower: 'abcdefghijkmnopqrstuvwxyz',
  numbers: '23456789',
  symbols: '!@#$%^&*()-_=+[]{}?'
};

function secureRandomInt(max) {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / max) * max;
    let rand = 0;
    do {
      window.crypto.getRandomValues(arr);
      rand = arr[0];
    } while (rand >= limit);
    return rand % max;
  }
  return Math.floor(Math.random() * max);
}

function generateSecurePassword() {
  if (!genOutput || !genLength) return;
  const length = parseInt(genLength.value, 10) || 16;

  const activeSets = [];
  if (optUpper && optUpper.checked) activeSets.push(CHARSETS.upper);
  if (optLower && optLower.checked) activeSets.push(CHARSETS.lower);
  if (optNumbers && optNumbers.checked) activeSets.push(CHARSETS.numbers);
  if (optSymbols && optSymbols.checked) activeSets.push(CHARSETS.symbols);

  // Guard: keep lowercase enabled if all unchecked
  if (activeSets.length === 0) {
    if (optLower) optLower.checked = true;
    activeSets.push(CHARSETS.lower);
  }

  const allChars = activeSets.join('');
  const chars = [];

  // Guarantee at least one character from each selected set
  activeSets.forEach((set) => {
    chars.push(set[secureRandomInt(set.length)]);
  });

  while (chars.length < length) {
    chars.push(allChars[secureRandomInt(allChars.length)]);
  }

  // Fisher-Yates shuffle with CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  genOutput.value = chars.join('');
}

let copyResetTimer = null;
async function copyGeneratedPassword() {
  if (!genOutput || !genOutput.value || !copyPasswordBtn) return;
  const text = genOutput.value;
  let success = false;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      success = true;
    }
  } catch (e) {}

  if (!success) {
    genOutput.select();
    try {
      document.execCommand('copy');
      success = true;
    } catch (e) {}
    window.getSelection && window.getSelection().removeAllRanges();
  }

  if (success) {
    copyPasswordBtn.classList.add('copied');
    copyPasswordBtn.textContent = t('tools.gen.copied');
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      copyPasswordBtn.classList.remove('copied');
      copyPasswordBtn.textContent = t('tools.gen.copy');
    }, 1800);
  }
}

/* =========================================
   Cyber Hygiene Readiness Checklist
   ========================================= */
const checklistBoxes = document.querySelectorAll('.sec-check');
const readinessScoreEl = document.getElementById('readinessScore');
const readinessBarEl = document.getElementById('readinessBar');
const readinessFeedbackEl = document.getElementById('readinessFeedback');

function updateReadinessScore() {
  if (!checklistBoxes.length) return;
  const total = checklistBoxes.length;
  const checked = Array.from(checklistBoxes).filter((cb) => cb.checked).length;
  const pct = Math.round((checked / total) * 100);

  if (readinessScoreEl) readinessScoreEl.textContent = `${pct}%`;
  if (readinessBarEl) readinessBarEl.style.width = `${pct}%`;

  if (readinessFeedbackEl) {
    if (checked === 0) {
      readinessFeedbackEl.textContent = t('tools.check.fbLow');
    } else if (checked < 4) {
      readinessFeedbackEl.textContent = t('tools.check.fbMid');
    } else if (checked < total) {
      readinessFeedbackEl.textContent = t('tools.check.fbHigh');
    } else {
      readinessFeedbackEl.textContent = t('tools.check.fbPerfect');
    }
  }
}

/* =========================================
   Phishing Simulation Quiz Engine
   ========================================= */
const quizProgress = document.getElementById('quizProgress');
const quizBody = document.getElementById('quizBody');
const quizSummary = document.getElementById('quizSummary');
const quizChannel = document.getElementById('quizChannel');
const quizSender = document.getElementById('quizSender');
const quizSubject = document.getElementById('quizSubject');
const quizContent = document.getElementById('quizContent');
const quizLink = document.getElementById('quizLink');
const btnLegit = document.getElementById('btnLegit');
const btnPhish = document.getElementById('btnPhish');
const quizFeedback = document.getElementById('quizFeedback');
const quizFeedbackTitle = document.getElementById('quizFeedbackTitle');
const quizFeedbackDetail = document.getElementById('quizFeedbackDetail');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizFinalScore = document.getElementById('quizFinalScore');
const quizFinalMsg = document.getElementById('quizFinalMsg');

function renderQuiz() {
  if (!quizBody || !quizSummary) return;
  const total = phishingQuestions.length;

  if (quizFinished) {
    quizBody.hidden = true;
    quizSummary.hidden = false;
    quizProgress.textContent = `${quizScore} / ${total}`;
    quizFinalScore.textContent = `${quizScore} / ${total}`;

    if (quizScore === total) {
      quizFinalMsg.textContent = t('tools.quiz.summaryPerfect');
    } else if (quizScore >= 2) {
      quizFinalMsg.textContent = t('tools.quiz.summaryGood');
    } else {
      quizFinalMsg.textContent = t('tools.quiz.summaryLow');
    }
    return;
  }

  quizBody.hidden = false;
  quizSummary.hidden = true;
  const q = phishingQuestions[quizIndex];
  const loc = q[currentLang] || q.th;

  quizProgress.textContent = `${quizIndex + 1} / ${total}`;
  quizChannel.textContent = loc.channel;
  quizSender.textContent = loc.sender;
  quizSubject.textContent = loc.subject;
  quizContent.textContent = loc.content;
  quizLink.textContent = loc.link;

  btnLegit.className = 'btn btn-outline btn-sm quiz-choice-btn';
  btnPhish.className = 'btn btn-outline btn-sm quiz-choice-btn';
  btnLegit.disabled = quizAnswered;
  btnPhish.disabled = quizAnswered;

  if (quizAnswered) {
    const isCorrect = quizLastChoice === q.answer;
    const chosenBtn = quizLastChoice === 'legit' ? btnLegit : btnPhish;
    chosenBtn.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');

    quizFeedback.hidden = false;
    quizFeedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'wrong'}`;
    quizFeedbackTitle.textContent = isCorrect ? t('tools.quiz.correct') : t('tools.quiz.wrong');
    quizFeedbackDetail.textContent = loc.explanation;
    quizNextBtn.textContent =
      quizIndex === total - 1 ? t('tools.quiz.finish') : t('tools.quiz.next');
  } else {
    quizFeedback.hidden = true;
  }
}

function handleQuizAnswer(choice) {
  if (quizAnswered || quizFinished) return;
  const q = phishingQuestions[quizIndex];
  quizAnswered = true;
  quizLastChoice = choice;
  if (choice === q.answer) {
    quizScore += 1;
  }
  renderQuiz();
}

function nextQuizStep() {
  if (quizIndex < phishingQuestions.length - 1) {
    quizIndex += 1;
    quizAnswered = false;
    quizLastChoice = null;
  } else {
    quizFinished = true;
  }
  renderQuiz();
}

function restartQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  quizLastChoice = null;
  quizFinished = false;
  renderQuiz();
}

/* =========================================
   10-Question Cyber Security Knowledge Exam Engine
   ========================================= */
const examStepBadge = document.getElementById('examStepBadge');
const examTopicTag = document.getElementById('examTopicTag');
const examLiveScore = document.getElementById('examLiveScore');
const examProgressBar = document.getElementById('examProgressBar');
const examDots = document.getElementById('examDots');
const examQuestionView = document.getElementById('examQuestionView');
const examQuestionText = document.getElementById('examQuestionText');
const examOptions = document.getElementById('examOptions');
const examExplanation = document.getElementById('examExplanation');
const examExpHead = document.getElementById('examExpHead');
const examExpText = document.getElementById('examExpText');
const examNextBtn = document.getElementById('examNextBtn');
const examResultView = document.getElementById('examResultView');
const examRankBadge = document.getElementById('examRankBadge');
const examFinalScore = document.getElementById('examFinalScore');
const examFinalDesc = document.getElementById('examFinalDesc');
const examReviewList = document.getElementById('examReviewList');

function getExamScore() {
  return examAnswers.reduce((acc, ans, idx) => {
    if (ans === knowledgeExamQuestions[idx].correctIndex) return acc + 1;
    return acc;
  }, 0);
}

function renderExamDots() {
  if (!examDots) return;
  examDots.innerHTML = '';
  knowledgeExamQuestions.forEach((q, idx) => {
    const dot = document.createElement('span');
    dot.className = 'exam-dot';
    const ans = examAnswers[idx];
    if (typeof ans === 'number') {
      dot.classList.add(ans === q.correctIndex ? 'correct' : 'wrong');
    } else if (!examFinished && idx === examIndex) {
      dot.classList.add('current');
    }
    examDots.appendChild(dot);
  });
}

function renderExam() {
  if (!examQuestionView || !examResultView) return;
  const total = knowledgeExamQuestions.length;
  const score = getExamScore();
  const letters = ['A', 'B', 'C', 'D'];

  if (examLiveScore) examLiveScore.textContent = String(score);
  renderExamDots();

  if (examFinished) {
    examQuestionView.hidden = true;
    examResultView.hidden = false;
    if (examStepBadge) examStepBadge.textContent = `${total} / ${total}`;
    if (examTopicTag) examTopicTag.textContent = `${Math.round((score / total) * 100)}%`;
    if (examProgressBar) examProgressBar.style.width = '100%';
    if (examFinalScore) examFinalScore.textContent = `${score} / ${total}`;

    let rankKey = 'exam.rankStarter';
    let descKey = 'exam.descStarter';
    if (score >= 9) {
      rankKey = 'exam.rankExpert';
      descKey = 'exam.descExpert';
    } else if (score >= 7) {
      rankKey = 'exam.rankPro';
      descKey = 'exam.descPro';
    } else if (score >= 5) {
      rankKey = 'exam.rankLearner';
      descKey = 'exam.descLearner';
    }
    if (examRankBadge) examRankBadge.textContent = t(rankKey);
    if (examFinalDesc) examFinalDesc.textContent = t(descKey);

    // Build full 10-question review list
    if (examReviewList) {
      examReviewList.innerHTML = '';
      knowledgeExamQuestions.forEach((q, idx) => {
        const loc = q[currentLang] || q.th;
        const userAns = examAnswers[idx];
        const isCorrect = userAns === q.correctIndex;

        const item = document.createElement('div');
        item.className = `exam-review-item ${isCorrect ? 'rev-correct' : 'rev-wrong'}`;

        const qEl = document.createElement('div');
        qEl.className = 'exam-review-q';
        qEl.textContent = `${idx + 1}. ${loc.question}`;

        const ansEl = document.createElement('div');
        ansEl.className = 'exam-review-ans';

        const yourLine = document.createElement('span');
        const userOptText = typeof userAns === 'number' ? loc.options[userAns] : '-';
        yourLine.appendChild(document.createTextNode(`${t('exam.yourAnswer')} `));
        const yourVal = document.createElement('span');
        if (!isCorrect) yourVal.className = 'wrong-ans';
        yourVal.textContent = `${letters[userAns] || '-'}. ${userOptText}`;
        yourLine.appendChild(yourVal);
        ansEl.appendChild(yourLine);

        if (!isCorrect) {
          const correctLine = document.createElement('span');
          correctLine.appendChild(document.createTextNode(`${t('exam.correctAnswer')} `));
          const correctStrong = document.createElement('strong');
          correctStrong.textContent = `${letters[q.correctIndex]}. ${loc.options[q.correctIndex]}`;
          correctLine.appendChild(correctStrong);
          ansEl.appendChild(correctLine);
        }

        item.appendChild(qEl);
        item.appendChild(ansEl);
        examReviewList.appendChild(item);
      });
    }
    return;
  }

  examQuestionView.hidden = false;
  examResultView.hidden = true;

  const q = knowledgeExamQuestions[examIndex];
  const loc = q[currentLang] || q.th;
  const userAns = examAnswers[examIndex];
  const isAnswered = typeof userAns === 'number';

  if (examStepBadge) examStepBadge.textContent = `${examIndex + 1} / ${total}`;
  if (examTopicTag) examTopicTag.textContent = loc.topic;
  if (examProgressBar) {
    const pct = Math.round(((examIndex + (isAnswered ? 1 : 0)) / total) * 100);
    examProgressBar.style.width = `${Math.max(pct, 10)}%`;
  }
  if (examQuestionText) examQuestionText.textContent = `${examIndex + 1}. ${loc.question}`;

  if (examOptions) {
    examOptions.innerHTML = '';
    loc.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exam-option-btn';
      btn.disabled = isAnswered;

      if (isAnswered) {
        if (idx === q.correctIndex) {
          btn.classList.add('opt-correct');
        } else if (idx === userAns) {
          btn.classList.add('opt-wrong');
        }
      }

      const letterSpan = document.createElement('span');
      letterSpan.className = 'exam-opt-letter';
      letterSpan.textContent = letters[idx];

      const textSpan = document.createElement('span');
      textSpan.textContent = optText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener('click', () => handleExamAnswer(idx));
      examOptions.appendChild(btn);
    });
  }

  if (examExplanation) {
    if (isAnswered) {
      const isCorrect = userAns === q.correctIndex;
      examExplanation.hidden = false;
      examExplanation.className = `exam-explanation ${isCorrect ? 'correct' : 'wrong'}`;
      if (examExpHead) examExpHead.textContent = isCorrect ? t('exam.correctHead') : t('exam.wrongHead');
      if (examExpText) examExpText.textContent = loc.explanation;
      if (examNextBtn) {
        examNextBtn.textContent = examIndex === total - 1 ? t('exam.finish') : t('exam.next');
      }
    } else {
      examExplanation.hidden = true;
    }
  }
}

function handleExamAnswer(optionIndex) {
  if (examFinished || typeof examAnswers[examIndex] === 'number') return;
  examAnswers[examIndex] = optionIndex;
  renderExam();
}

function nextExamQuestion() {
  if (examIndex < knowledgeExamQuestions.length - 1) {
    examIndex += 1;
  } else {
    examFinished = true;
  }
  renderExam();
}

function restartExam() {
  examIndex = 0;
  examAnswers = [];
  examFinished = false;
  renderExam();
}

/* =========================================
   CyberShield Assistant Chatbot
   Google Gemini API (Client-side BYOK via localStorage)
   + Offline Placeholder Fallback
   ========================================= */
const chatFab = document.getElementById('chatFab');
const chatWindow = document.getElementById('chatWindow');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatSettingsBtn = document.getElementById('chatSettingsBtn');
const chatSettingsPanel = document.getElementById('chatSettingsPanel');
const chatStatusDot = document.getElementById('chatStatusDot');
const chatModeLabel = document.getElementById('chatModeLabel');
const geminiApiKeyInput = document.getElementById('geminiApiKeyInput');
const toggleApiKeyBtn = document.getElementById('toggleApiKeyBtn');
const geminiModelSelect = document.getElementById('geminiModelSelect');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const clearApiKeyBtn = document.getElementById('clearApiKeyBtn');
const apiKeyStatus = document.getElementById('apiKeyStatus');
const chatMessages = document.getElementById('chatMessages');
const chatTyping = document.getElementById('chatTyping');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

let chatHistory = [];

function getStoredGeminiKey() {
  try {
    return (localStorage.getItem(STORAGE_KEYS.geminiKey) || '').trim();
  } catch (e) {
    return '';
  }
}

function getStoredGeminiModel() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.geminiModel);
    if (!saved || !ALLOWED_GEMINI_MODEL_IDS.includes(saved)) {
      return DEFAULT_GEMINI_MODEL;
    }
    return saved;
  } catch (e) {
    return DEFAULT_GEMINI_MODEL;
  }
}

async function fetchAvailableGeminiModels(apiKey) {
  if (!apiKey) return ALLOWED_GEMINI_MODEL_IDS;
  try {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': apiKey }
    });
    if (!res.ok) return ALLOWED_GEMINI_MODEL_IDS;
    const data = await res.json();
    if (!data || !Array.isArray(data.models)) return ALLOWED_GEMINI_MODEL_IDS;

    const availableSet = new Set(
      data.models
        .filter(
          (m) =>
            m &&
            typeof m.name === 'string' &&
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes('generateContent')
        )
        .map((m) => m.name.replace(/^models\//, ''))
    );

    const filtered = RECOMMENDED_GEMINI_MODELS.filter((m) => availableSet.has(m.id));
    const listToShow = filtered.length ? filtered : RECOMMENDED_GEMINI_MODELS;

    if (geminiModelSelect) {
      const current = getStoredGeminiModel();
      geminiModelSelect.innerHTML = '';
      listToShow.forEach((m) => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = m.label;
        geminiModelSelect.appendChild(opt);
      });
      const chosen = listToShow.some((m) => m.id === current) ? current : listToShow[0].id;
      geminiModelSelect.value = chosen;
      try {
        localStorage.setItem(STORAGE_KEYS.geminiModel, chosen);
      } catch (e) {}
    }

    return listToShow.map((m) => m.id);
  } catch (e) {
    return ALLOWED_GEMINI_MODEL_IDS;
  }
}

function updateChatModeIndicator() {
  const hasKey = Boolean(getStoredGeminiKey());
  if (chatStatusDot) chatStatusDot.classList.toggle('connected', hasKey);
  if (chatModeLabel) {
    chatModeLabel.textContent = hasKey ? t('chat.modeLive') : t('chat.modeDemo');
  }
}

function updateApiKeyVisibilityLabel() {
  if (!geminiApiKeyInput || !toggleApiKeyBtn) return;
  const isHidden = geminiApiKeyInput.type === 'password';
  toggleApiKeyBtn.textContent = isHidden ? t('tools.pw.show') : t('tools.pw.hide');
}

function toggleChatSettings(forceState) {
  if (!chatSettingsPanel || !chatSettingsBtn) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : chatSettingsPanel.hidden;
  chatSettingsPanel.hidden = !shouldOpen;
  chatSettingsBtn.classList.toggle('active', shouldOpen);
  chatSettingsBtn.setAttribute('aria-expanded', String(shouldOpen));

  if (shouldOpen) {
    const storedKey = getStoredGeminiKey();
    if (geminiApiKeyInput) geminiApiKeyInput.value = storedKey;
    if (geminiModelSelect) geminiModelSelect.value = getStoredGeminiModel();
    if (apiKeyStatus) {
      apiKeyStatus.textContent = '';
      apiKeyStatus.classList.remove('err');
    }
    if (storedKey) {
      fetchAvailableGeminiModels(storedKey);
    }
  }
}

async function saveGeminiSettings() {
  if (!geminiApiKeyInput || !apiKeyStatus) return;
  const key = geminiApiKeyInput.value.trim();
  const model = geminiModelSelect ? geminiModelSelect.value : DEFAULT_GEMINI_MODEL;

  if (!key || key.length < 20) {
    apiKeyStatus.textContent = t('chat.invalidKeyMsg');
    apiKeyStatus.classList.add('err');
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEYS.geminiKey, key);
    localStorage.setItem(STORAGE_KEYS.geminiModel, model);
  } catch (e) {}

  chatHistory = [];
  apiKeyStatus.classList.remove('err');
  apiKeyStatus.textContent = '';
  updateChatModeIndicator();

  // Close API Key panel immediately and jump straight back into chat
  toggleChatSettings(false);
  appendChatMessage(`${t('chat.savedMsg')} (\`${model}\`)`, 'bot');
  if (chatInput) chatInput.focus();

  // Refresh available recommended models in background
  fetchAvailableGeminiModels(key);
}

function clearGeminiSettings() {
  try {
    localStorage.removeItem(STORAGE_KEYS.geminiKey);
    localStorage.removeItem(STORAGE_KEYS.geminiModel);
  } catch (e) {}

  chatHistory = [];
  if (geminiApiKeyInput) geminiApiKeyInput.value = '';
  if (geminiModelSelect) geminiModelSelect.value = DEFAULT_GEMINI_MODEL;
  if (apiKeyStatus) {
    apiKeyStatus.classList.remove('err');
    apiKeyStatus.textContent = t('chat.clearedMsg');
  }
  updateChatModeIndicator();
}

/**
 * Sends a user message to Google Gemini API (when a user-supplied API key is saved in localStorage),
 * or falls back to local placeholder responses in Demo Mode.
 *
 * @param {string} message - The user's input message.
 * @returns {Promise<string>} - The assistant's reply text.
 */
async function callGeminiEndpoint(apiKey, model, systemPrompt, contents) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  return fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemPrompt }]
      },
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096
      }
    })
  });
}

async function sendMessageToAI(message) {
  const apiKey = getStoredGeminiKey();
  let model = getStoredGeminiModel();

  if (apiKey) {
    const systemPrompt =
      currentLang === 'en'
        ? 'You are CyberShield Assistant, a clear, friendly, and thorough Cyber Security educator and defender. Answer in English (or match the user language if they ask in Thai). Give complete, well-structured, practical defensive advice with numbered steps or bullet points covering phishing, ransomware, passwords, 2FA, Zero Trust, and incident response. Mention Thailand emergency hotlines (1441 AOC Cyber Police, ThaiCERT, 1212 OCC) when relevant to victims in Thailand. Never provide instructions for illegal hacking or exploiting targets.'
        : 'คุณคือ CyberShield Assistant ผู้ช่วยด้านความมั่นคงปลอดภัยทางไซเบอร์ที่เป็นมิตร ชัดเจน และอธิบายครบถ้วนเข้าใจง่าย ตอบเป็นภาษาไทย (หรือตามภาษาที่ผู้ใช้ถาม) โดยจัดรูปแบบเป็นข้อๆ ที่อ่านง่ายและให้คำแนะนำเชิงป้องกันที่ทำตามได้จริงเกี่ยวกับฟิชชิง แรนซัมแวร์ รหัสผ่าน 2FA Zero Trust และการรับมือเหตุฉุกเฉิน พร้อมระบุสายด่วนไทย เช่น 1441 (ศูนย์ AOC/ตำรวจไซเบอร์), ThaiCERT และ 1212 OCC เมื่อเกี่ยวข้อง ห้ามให้วิธีการแฮกหรือโจมตีระบบผู้อื่นโดยเด็ดขาด';

    const contents = [
      ...chatHistory.slice(-10),
      { role: 'user', parts: [{ text: message }] }
    ];

    let response = await callGeminiEndpoint(apiKey, model, systemPrompt, contents);

    // Auto-failover across recommended text-chat models on 404 / 503 / 429
    if (response.status === 404 || response.status === 503 || response.status === 429) {
      const originalStatus = response.status;
      const available = await fetchAvailableGeminiModels(apiKey);
      const candidates = Array.from(
        new Set([...(available || []), ...ALLOWED_GEMINI_MODEL_IDS])
      )
        .filter((id) => id && id !== model && ALLOWED_GEMINI_MODEL_IDS.includes(id))
        .slice(0, 4);

      for (const fallbackModel of candidates) {
        const retryRes = await callGeminiEndpoint(apiKey, fallbackModel, systemPrompt, contents);
        if (retryRes.ok) {
          response = retryRes;
          model = fallbackModel;
          if (originalStatus === 404) {
            try {
              localStorage.setItem(STORAGE_KEYS.geminiModel, model);
            } catch (e) {}
            if (geminiModelSelect) geminiModelSelect.value = model;
          }
          break;
        }
        response = retryRes;
      }
    }

    if (!response.ok) {
      let errDetail = '';
      try {
        const errJson = await response.json();
        errDetail = errJson && errJson.error && errJson.error.message ? errJson.error.message : '';
      } catch (e) {}

      if (response.status === 400 || response.status === 401 || response.status === 403) {
        const err = new Error('AUTH_ERROR');
        err.detail = errDetail;
        throw err;
      }
      if (response.status === 429) {
        const err = new Error('QUOTA_ERROR');
        err.detail = errDetail;
        throw err;
      }
      if (response.status === 503) {
        const err = new Error('BUSY_ERROR');
        err.detail = errDetail;
        throw err;
      }
      const err = new Error('API_ERROR');
      err.detail = errDetail || `HTTP ${response.status}`;
      throw err;
    }

    const data = await response.json();
    const parts =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts;

    const replyText = Array.isArray(parts)
      ? parts
          .filter((p) => p && !p.thought && typeof p.text === 'string')
          .map((p) => p.text)
          .join('')
          .trim()
      : '';

    if (!replyText) {
      throw new Error('EMPTY_REPLY');
    }

    chatHistory.push({ role: 'user', parts: [{ text: message }] });
    chatHistory.push({ role: 'model', parts: [{ text: replyText }] });
    if (chatHistory.length > 12) {
      chatHistory = chatHistory.slice(-12);
    }

    return replyText;
  }

  // Fallback Demo Mode (when no Google Gemini API key is configured)
  await new Promise((resolve) => setTimeout(resolve, 800));

  const q = message.toLowerCase();
  const isEn = currentLang === 'en';

  if (q.includes('phish') || q.includes('ลิงก์') || q.includes('link') || q.includes('ปลอม') || q.includes('sms')) {
    return isEn
      ? '[Demo Mode] To verify a suspicious link: 1) Check the exact root domain carefully for typos. 2) Never enter OTPs or passwords from an urgent SMS/email link. 3) Open the official app or website directly.\n(Tip: Click the **API Key** button above to connect Google Gemini AI.)'
      : '[โหมดจำลอง] วิธีตรวจสอบลิงก์ปลอมเบื้องต้น:\n1) ตรวจชื่อโดเมนหลักให้ละเอียดว่าสะกดผิดหรือไม่\n2) ห้ามกรอกรหัสผ่านหรือ OTP ผ่านลิงก์ที่ส่งมาทาง SMS/อีเมลเร่งด่วน\n3) เข้าใช้งานผ่านแอปหรือพิมพ์เว็บไซต์ทางการด้วยตนเองเสมอครับ\n(กดปุ่ม **API Key** ด้านบนเพื่อเชื่อมต่อ Google Gemini AI)';
  }

  if (q.includes('แฮก') || q.includes('hack') || q.includes('1441') || q.includes('โกง') || q.includes('scam')) {
    return isEn
      ? '[Demo Mode] If you suspect an account compromise: 1) Disconnect suspicious devices and change passwords immediately. 2) Revoke all active sessions and enable 2FA. 3) For scams in Thailand, call hotline 1441 (AOC / Cyber Police) 24/7.'
      : '[โหมดจำลอง] หากสงสัยว่าโดนแฮกหรือถูกหลอกลวง:\n1) รีบเปลี่ยนรหัสผ่านและกดออกจากระบบทุกอุปกรณ์ทันที\n2) เปิดยืนยันตัวตน 2 ชั้น (2FA)\n3) หากเกิดความเสียหายทางการเงิน โทรสายด่วนศูนย์ AOC ตำรวจไซเบอร์ 1441 ได้ตลอด 24 ชม. ครับ';
  }

  if (q.includes('2fa') || q.includes('mfa') || q.includes('otp') || q.includes('passkey')) {
    return isEn
      ? '[Demo Mode] 2FA / MFA adds a second verification step beyond your password—such as an Authenticator app or Passkey. Even if someone steals your password, they cannot log in without that second factor.'
      : '[โหมดจำลอง] 2FA / MFA คือการยืนยันตัวตน 2 ชั้นขึ้นไป เช่น รหัสผ่าน + แอป Authenticator หรือ Passkey ช่วยป้องกันไม่ให้ผู้อื่นเข้าบัญชีได้แม้รหัสผ่านจะรั่วไหลครับ';
  }

  if (q.includes('password') || q.includes('รหัสผ่าน')) {
    return isEn
      ? '[Demo Mode] A strong password should be at least 12–16 characters long, unique for every website, and stored in a Password Manager. Try our Password Generator in Section 03!'
      : '[โหมดจำลอง] รหัสผ่านที่ปลอดภัยควรยาวอย่างน้อย 12–16 ตัวอักษร ไม่ซ้ำกันในแต่ละเว็บ และแนะนำให้ใช้ Password Manager คุณสามารถลองสุ่มรหัสผ่านได้ที่ส่วนที่ 03 บนหน้าเว็บนี้เลยครับ';
  }

  return isEn
    ? `[Demo Mode] Thanks for asking about "${message}". Click the **API Key** button in the chat header to paste your Google Gemini API key for live AI responses!`
    : `[โหมดจำลอง] ขอบคุณสำหรับคำถามเรื่อง "${message}" คุณสามารถกดปุ่ม **API Key** ด้านบนหน้าต่างแชทเพื่อใส่ Google Gemini API Key และคุยกับ AI จริงได้ทันทีครับ`;
}

function formatSafeChatMarkdown(text) {
  const escaped = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  return escaped
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>');
}

function appendChatMessage(text, sender, isWelcome = false) {
  if (!chatMessages) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  if (isWelcome) div.setAttribute('data-chat-welcome', 'true');
  if (sender === 'bot') {
    div.innerHTML = formatSafeChatMarkdown(text);
  } else {
    div.textContent = text;
  }
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function toggleChatWindow(forceState) {
  if (!chatWindow || !chatFab) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : chatWindow.hidden;
  chatWindow.hidden = !shouldOpen;
  chatFab.setAttribute('aria-expanded', String(shouldOpen));

  if (shouldOpen) {
    if (!chatInitialized) {
      appendChatMessage(t('chat.welcome'), 'bot', true);
      chatInitialized = true;
    }
    if (chatInput) chatInput.focus();
  }
}

async function handleChatSubmit(rawMessage) {
  const text = (rawMessage || '').trim();
  if (!text || chatSending) return;

  chatSending = true;
  if (chatSendBtn) chatSendBtn.disabled = true;
  if (chatInput) chatInput.value = '';

  appendChatMessage(text, 'user');

  if (chatTyping) chatTyping.hidden = false;
  if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const reply = await sendMessageToAI(text);
    appendChatMessage(reply, 'bot');
  } catch (err) {
    let errMsg = t('chat.errGeneric');
    if (err && err.message === 'AUTH_ERROR') {
      errMsg = t('chat.errAuth');
    } else if (err && err.message === 'QUOTA_ERROR') {
      errMsg = t('chat.errQuota');
    } else if (err && err.message === 'BUSY_ERROR') {
      errMsg = t('chat.errBusy');
    } else if (err && err.detail) {
      errMsg = `${t('chat.errGeneric')} (${err.detail})`;
    }
    appendChatMessage(errMsg, 'error');
  } finally {
    if (chatTyping) chatTyping.hidden = true;
    if (chatSendBtn) chatSendBtn.disabled = false;
    chatSending = false;
    if (chatInput) chatInput.focus();
  }
}

/* =========================================
   Event Listeners & Initialization
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  // Theme button
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  // Language button
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'th' ? 'en' : 'th');
    });
  }

  // Font Size Control buttons (A- / A / A+)
  const fontDecreaseBtn = document.getElementById('fontDecreaseBtn');
  const fontResetBtn = document.getElementById('fontResetBtn');
  const fontIncreaseBtn = document.getElementById('fontIncreaseBtn');
  if (fontDecreaseBtn) {
    fontDecreaseBtn.addEventListener('click', () => applyFontSize(currentFontSize - FONT_SIZE_STEP));
  }
  if (fontResetBtn) {
    fontResetBtn.addEventListener('click', () => applyFontSize(FONT_SIZE_DEFAULT));
  }
  if (fontIncreaseBtn) {
    fontIncreaseBtn.addEventListener('click', () => applyFontSize(currentFontSize + FONT_SIZE_STEP));
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Threat Cards -> Open Detail Modal
  document.querySelectorAll('.threat-card[data-threat-id]').forEach((card) => {
    const id = card.getAttribute('data-threat-id');
    card.addEventListener('click', () => openThreatModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openThreatModal(id);
      }
    });
  });

  // Modal close handlers
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCloseFooterBtn = document.getElementById('modalCloseFooterBtn');
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeThreatModal);
  if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeThreatModal);
  if (threatModal) {
    threatModal.addEventListener('click', (e) => {
      if (e.target === threatModal) closeThreatModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (threatModal && !threatModal.hidden) {
        closeThreatModal();
      } else if (chatWindow && !chatWindow.hidden) {
        toggleChatWindow(false);
      }
    }
  });

  // Password Analyzer events
  if (pwInput) pwInput.addEventListener('input', evaluatePassword);
  if (togglePwBtn && pwInput) {
    togglePwBtn.addEventListener('click', () => {
      pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
      updatePasswordVisibilityLabel();
    });
  }

  // Password Generator events
  if (genLength && genLengthVal) {
    genLength.addEventListener('input', () => {
      genLengthVal.textContent = genLength.value;
      generateSecurePassword();
    });
  }
  [optUpper, optLower, optNumbers, optSymbols].forEach((opt) => {
    if (!opt) return;
    opt.addEventListener('change', () => {
      const anyChecked = [optUpper, optLower, optNumbers, optSymbols].some((c) => c && c.checked);
      if (!anyChecked) opt.checked = true;
      generateSecurePassword();
    });
  });
  if (generateBtn) generateBtn.addEventListener('click', generateSecurePassword);
  if (copyPasswordBtn) copyPasswordBtn.addEventListener('click', copyGeneratedPassword);
  if (testGeneratedBtn && pwInput && genOutput) {
    testGeneratedBtn.addEventListener('click', () => {
      pwInput.value = genOutput.value;
      pwInput.type = 'text';
      updatePasswordVisibilityLabel();
      evaluatePassword();
      pwInput.focus();
    });
  }

  // Checklist events
  checklistBoxes.forEach((cb) => cb.addEventListener('change', updateReadinessScore));

  // Phishing Quiz events
  if (btnLegit) btnLegit.addEventListener('click', () => handleQuizAnswer('legit'));
  if (btnPhish) btnPhish.addEventListener('click', () => handleQuizAnswer('phishing'));
  if (quizNextBtn) quizNextBtn.addEventListener('click', nextQuizStep);
  const quizRestartBtn = document.getElementById('quizRestartBtn');
  if (quizRestartBtn) quizRestartBtn.addEventListener('click', restartQuiz);

  // 10-Question Knowledge Exam events
  if (examNextBtn) examNextBtn.addEventListener('click', nextExamQuestion);
  const examRestartBtn = document.getElementById('examRestartBtn');
  if (examRestartBtn) examRestartBtn.addEventListener('click', restartExam);

  // Chatbot events
  if (chatFab) chatFab.addEventListener('click', () => toggleChatWindow());
  if (chatCloseBtn) chatCloseBtn.addEventListener('click', () => toggleChatWindow(false));
  if (chatSettingsBtn) chatSettingsBtn.addEventListener('click', () => toggleChatSettings());
  if (saveApiKeyBtn) saveApiKeyBtn.addEventListener('click', saveGeminiSettings);
  if (clearApiKeyBtn) clearApiKeyBtn.addEventListener('click', clearGeminiSettings);
  if (toggleApiKeyBtn && geminiApiKeyInput) {
    toggleApiKeyBtn.addEventListener('click', () => {
      geminiApiKeyInput.type = geminiApiKeyInput.type === 'password' ? 'text' : 'password';
      updateApiKeyVisibilityLabel();
    });
  }
  if (geminiModelSelect) {
    geminiModelSelect.addEventListener('change', () => {
      if (getStoredGeminiKey()) {
        try {
          localStorage.setItem(STORAGE_KEYS.geminiModel, geminiModelSelect.value);
        } catch (e) {}
      }
    });
  }
  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleChatSubmit(chatInput.value);
    });
  }
  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      handleChatSubmit(chip.textContent);
    });
  });

  // Load saved preferences & initial render
  let savedLang = 'th';
  let savedFontSize = FONT_SIZE_DEFAULT;
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.lang);
    if (stored === 'th' || stored === 'en') savedLang = stored;
    const storedFont = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize), 10);
    if (!isNaN(storedFont)) savedFontSize = storedFont;
  } catch (e) {}

  generateSecurePassword();
  applyTheme(currentTheme);
  applyFontSize(savedFontSize);
  applyLanguage(savedLang);
});
