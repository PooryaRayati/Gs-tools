import { Inter, Sora } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

/* ------------------------------------------------------------------ */
/* Content. Edit the text here.                                        */
/* ------------------------------------------------------------------ */

interface TitledText {
  title: string;
  text: string;
}

interface Step extends TitledText {
  label: string;
  final?: boolean;
}

const pillars: TitledText[] = [
  { title: "پرداخت", text: "پس از پرداخت سبد حرید خود دیگر امکان بازگشت مبلغ وجود نخواهد داشت" },
  { title: "گارانتی", text: "محصولات جی اس تولز دارای گارانتی است که پس از حرید به همراه محصول ارسال میگردد"},
  { title: "مرجوع کالا", text: "امکان مرجوع کردن کالا تا 7 روز وجود دارد پس از این مدت دیگر امکان مرجوعی وجود ندارد" },
];

const rules: TitledText[] = [
  { title: "مرجوعی", text: "در صورت مغایرت محصول ارسالی , محصول را تا قبل از 7 روز پس از ارسال مرجوع کنید" },
  { title: "پرداخت", text: "درصورت بروز مشکل در پرداخت با پشتیبانی تماس بگیرید" },
  { title: "حق و حقوق", text: "تمام حقوق این سایت برای جی اس تولز محفوظ است و با متخلفین برخورد قضایی میشود" },
  { title: "اطلاعات کاربر", text: "در صورت اشتباه در وارد کردن اطلاعاتی مانند آدرس, شماره تلفن و ... جی اس تولز هیچ مسولیتی را قبول نمی کند" },
  { title: "امنیت", text: "جی اس تولز تمام اطلاعات کاربران را محافظت میکند , در صورت تعرض به اطلاعات دیگران پیگرد قانونی میشود" },
  { title: "کد های دریافتی", text: "اطلاعاتی مانند کد های دریافتی و رمز و نام کاربری خود را هرگز به دیگران ندهید" },
];

const steps: Step[] = [
  { label: "Step 1", title: "Warning", text: "A private message explaining what went wrong." },
  { label: "Step 2", title: "Mute", text: "You cannot post for 24 hours." },
  { label: "Step 3", title: "Temporary ban", text: "Removed from the community for 7 days." },
  { label: "Step 4", title: "Permanent ban", text: "Removed for good, with no return.", final: true },
];

const lastUpdated = "November 26, 2026";

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const css = `
/* Layout: one centered column on a deep-navy to periwinkle sky gradient; frosted rule cards, a four-step enforcement ladder, and a light footer. */
.root {
  --navy: #0b0e55;
  --indigo: #1a24b0;
  --cobalt: #2f3dd6;
  --periwinkle: #8c9ef8;
  --mist: #e3e7ff;
  --glass: rgba(9, 12, 78, 0.52);
  --glass-strong: rgba(9, 12, 78, 0.7);
  --line: rgba(227, 231, 255, 0.2);
  --soft: rgba(227, 231, 255, 0.78);
  --alert: #ffc2b5;
  color-scheme: dark;
}
* { box-sizing: border-box; }
body { margin: 0; }

.root {
  min-height: 100vh;
  background-color: red;
  background-image: linear-gradient(180deg, #002fffa4 0%, rgb(255, 0, 76) 30%, #4659dc 65%, #8c9ef8 100%);
  color: var(--mist);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  text-align: right;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
  padding-block: 56px 40px;
  -webkit-font-smoothing: antialiased;
}
.wrap { max-width: 880px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px; }
.wrap > * { min-width: 0; }

/* Header */
.eyebrow {
  font-size: 0.78rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
  color: var(--periwinkle); margin: 0 0 16px;
}
h1 {
  font-family: var(--font-display); font-weight: 700; margin: 0 0 18px;
  font-size: clamp(2.4rem, 8vw, 4.2rem); line-height: 1.04; letter-spacing: -0.02em;
  color: #fff; text-wrap: balance;
}
.lede { font-size: 1.1rem; max-width: 65ch; margin: 0; color: var(--soft); }

/* Principles */
.pillars { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.pillar {
  border: 1px solid var(--line); border-radius: 18px; padding: 20px 22px;
  background: linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03));
}
.pillar b { display: block; font-family: var(--font-display); font-size: 1.05rem; color: #fff; margin-bottom: 4px; }
.pillar span { font-size: 0.93rem; color: var(--soft); }

/* Section headings */
h2 {
  font-family: var(--font-display); font-weight: 600; font-size: 1.5rem; margin: 0 0 20px;
  color: #fff; letter-spacing: -0.01em; text-wrap: balance;
}

/* Rules */
.rules { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 16px; }
.rule {
  display: grid; grid-template-columns: auto 1fr; gap: 6px 18px;
  background: var(--glass); border: 1px solid var(--line); border-radius: 20px; padding: 24px;
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  transition: transform .2s ease, border-color .2s ease;
}
.rule:hover { transform: translateY(-3px); border-color: rgba(227,231,255,0.45); }
.rule .n {
  grid-row: span 2; width: 44px; height: 44px; border-radius: 14px; display: grid; place-items: center;
  font-family: var(--font-display); font-weight: 700; font-size: 1.1rem; color: var(--navy);
  background: linear-gradient(145deg, #fff, var(--periwinkle));
  font-variant-numeric: tabular-nums;
}
.rule h3 { margin: 2px 0 0; font-family: var(--font-display); font-size: 1.08rem; font-weight: 600; color: #fff; }
.rule p { margin: 0; font-size: 0.96rem; color: var(--soft); }

/* Enforcement */
.ladder { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
.step {
  position: relative; background: var(--glass-strong); border: 1px solid var(--line);
  border-radius: 18px; padding: 20px 20px 22px;
}
.step small { display: block; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--periwinkle); margin-bottom: 8px; }
.step b { font-family: var(--font-display); font-size: 1.1rem; color: #fff; display: block; }
.step span { font-size: 0.88rem; color: var(--soft); }
.step.last { border-color: rgba(255, 194, 181, 0.55); }
.step.last small { color: var(--alert); }
.note { margin: 16px 0 0; font-size: 0.92rem; color: var(--soft); }

/* Report box */
.report {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px;
  border-radius: 22px; padding: 28px; background: #fff; color: var(--navy);
}
.report > div { flex: 1 1 280px; min-width: 0; }
.report h2 { color: var(--navy); margin-bottom: 6px; font-size: 1.3rem; }
.report p { margin: 0; color: #2b3070; font-size: 0.97rem; }
.pill {
  font-family: var(--font-display); font-weight: 600; font-size: 0.95rem; color: #fff;
  background: linear-gradient(135deg, var(--cobalt), var(--indigo)); padding: 12px 22px; border-radius: 999px; white-space: nowrap;
}

/* Footer sits on the light end of the gradient */
footer { text-align: center; color: var(--navy); font-size: 0.9rem; font-weight: 500; }
footer p { margin: 0 0 4px; }

:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .rule { transition: none; } .rule:hover { transform: none; } }
`;

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function RulesPage() {
  return (
    <div className={`root ${inter.variable} ${sora.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main className="wrap">
        <header>
          <p className="eyebrow">مقررات سایت</p>
          <h1 className=" font-Base_font">قوانین و مقررات</h1>
          <div className="flex justify-end">
            <p className="lede">
              در صورت عدم پیروی از مقررات , فروشگاه جی اس تولز هیچ مسولیتی را نمی پذیرد
            </p>
          </div>
        </header>

        <section className="pillars" aria-label="Our principles">
          {pillars.map((p) => (
            <div className="pillar" key={p.title}>
              <b>{p.title}</b>
              <span>{p.text}</span>
            </div>
          ))}
        </section>

        <section>
          <h2>قوانین</h2>
          <ol className="rules">
            {rules.map((r, i) => (
              <li className="rule" key={r.title}>
                <span className="n">{i + 1}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>What happens if a rule is broken</h2>
          <ol className="ladder">
            {steps.map((s) => (
              <li className={s.final ? "step last" : "step"} key={s.label}>
                <small>{s.label}</small>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          <p className="note">Serious violations, such as threats or illegal content, can skip straight to a ban.</p>
        </section>

        <section className="report">
          <div>
            <h2>See something wrong?</h2>
            <p>Message any moderator privately with a link or screenshot. Reports are always kept confidential.</p>
          </div>
          <span className="pill">Contact a moderator</span>
        </section>

        <footer>
          <p>Last updated {lastUpdated}</p>
          <p>By taking part, you agree to follow these rules.</p>
        </footer>
      </main>
    </div>
  );
}
