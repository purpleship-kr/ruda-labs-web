import Link from 'next/link';
import { Gasoek_One } from 'next/font/google';
import { getStudioContent } from '@/data/studioContent';
import { ROUTES, type Locale } from '@/i18n/config';
import { MESSAGES } from '@/i18n/messages';
import { LanguageSwitch } from './LanguageSwitch';

const gasoek = Gasoek_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-gasoek',
});

/* One policy in six languages, served at /privacy (Korean chrome, Korean shown
   first) and /en/privacy (English chrome, English shown first).
   The apps open it as /privacy#en, /privacy#ja, ... so the language is picked
   by the address alone (see ".policy" in globals.css): no script, the page's
   own language without a hash, and all six shown in browsers without :has().
   It promises what the apps' ad config does: change both together.
   - Kids apps: no ads at all, one unlock_all purchase behind a Parental Gate.
   - General audience apps: AdMob with non-personalized ads, plus IAP. */
const KIDS_APPS = 'Capybara Town, Hedgehog Town';
const GENERAL_APPS = 'Capybara Crush, Capybara Snack Bar, Suspicious Paris Hotel, Skyward Tower';

function Audiences({
  heading,
  kids,
  general,
}: {
  heading: string;
  kids: [label: string, text: string];
  general: [label: string, text: string];
}) {
  return (
    <>
      <h3>{heading}</h3>
      <dl className="audiences">
        <div>
          <dt>{kids[0]}</dt>
          <dd>
            <b lang="en">{KIDS_APPS}</b>
            {kids[1]}
          </dd>
        </div>
        <div>
          <dt>{general[0]}</dt>
          <dd>
            <b lang="en">{GENERAL_APPS}</b>
            {general[1]}
          </dd>
        </div>
      </dl>
    </>
  );
}

const LANGUAGES = [
  { id: 'ko', lang: 'ko', label: '한국어' },
  { id: 'en', lang: 'en', label: 'English' },
  { id: 'ja', lang: 'ja', label: '日本語' },
  { id: 'zh', lang: 'zh-CN', label: '简体中文' },
  { id: 'es', lang: 'es', label: 'Español' },
  { id: 'fr', lang: 'fr', label: 'Français' },
];

export function PrivacyPolicy({ locale }: { locale: Locale }) {
  const t = MESSAGES[locale];
  const { studio } = getStudioContent(locale);
  const home = ROUTES.home[locale];
  /* Marks the language shown when the address names none. */
  const shownFirst = (id: string) => (id === locale ? true : undefined);

  return (
    <div className={`site policy ${gasoek.variable}`} lang={locale}>
      <header className="bar">
        <Link href={home} className="wordmark">
          {studio.name}
        </Link>
        <nav aria-label={t.nav.label}>
          <Link href={`${home}#games`}>{t.nav.games}</Link>
          <Link href={`${home}#notices`}>{t.nav.notices}</Link>
          <Link href={`${home}#about`}>{t.nav.about}</Link>
          <Link href={`${home}#contact`}>{t.nav.contact}</Link>
        </nav>
        <LanguageSwitch page="privacy" locale={locale} />
      </header>

      <div className="policy-head">
        <p className="hero-lead">{t.privacy.lead}</p>
        <h1 lang="en">{studio.name} Games</h1>
        <nav className="langs" aria-label="Language">
          {LANGUAGES.map(({ id, lang, label }) => (
            <a key={id} href={`#${id}`} lang={lang} data-default={shownFirst(id)}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <main>
        <section id="ko" lang="ko" data-default={shownFirst('ko')}>
          <div className="policy-side">
            <h2>개인정보 처리방침</h2>
            <p className="date">시행일: 2027년 1월 2일</p>
          </div>
          <div className="policy-body">
            <p className="sum">일반 이용자용 앱은 Google AdMob 광고를 보여 주고 인앱결제를 제공합니다. 키즈 앱에는 광고가 없고, 보호자 확인을 거쳐야 하는 인앱결제 하나만 있습니다. 웹 버전에는 광고도 결제도 없습니다. 회원가입은 없으며, 게임 기록은 기기에만 저장됩니다.</p>
            <Audiences
              heading="키즈 앱과 일반 이용자용 앱"
              kids={['키즈 앱', '어린이를 위한 앱입니다. 광고가 전혀 나오지 않으므로 행동 기반(맞춤형) 광고도 없고, 아래 3항은 적용되지 않습니다. 인앱결제는 모든 콘텐츠를 한 번에 여는 상품(unlock_all) 하나뿐이며, 보호자 확인(Parental Gate)을 통과해야 구매 화면이 열립니다.']}
              general={['일반 이용자용 앱', '모든 연령이 즐길 수 있지만 어린이를 주 대상으로 하지 않는 앱입니다. Google AdMob 광고(3항)와 인앱결제(4항)가 있습니다.']}
            />
            <h3>1. RUDA LABS가 수집하는 정보</h3>
            <p>RUDA LABS는 회원 계정, 분석 도구, 게임 기록용 서버를 운영하지 않으며 이름, 연락처, 사진, 정확한 위치를 요청하지 않습니다. 이메일로 문의하시면 그 주소와 내용은 답변하는 데에만 사용합니다. 모바일 앱에서는 아래의 광고 업체와 앱 스토어가 정보를 직접 처리합니다.</p>
            <h3>2. 기기에 저장되는 게임 기록</h3>
            <p>코인, 점수와 기록, 하던 게임, 상점에서 얻은 물건과 부스터, 업적, 일일 챌린지, 본 광고 횟수, 소리와 언어 설정, 구매한 상품과 결제 확인 번호는 이용 중인 기기(앱 저장 공간 또는 브라우저)에만 저장되며 RUDA LABS로 전송되지 않습니다. 앱을 삭제하거나 브라우저에서 이 사이트의 데이터를 지우면 기기에서 삭제됩니다.</p>
            <h3>3. 광고 (모바일 앱)</h3>
            <p>앱은 Google AdMob을 사용합니다. 보상형 광고는 직접 선택할 때만 나오고, 전면 광고는 게임이 끝난 뒤 가끔 나옵니다. Google은 광고를 보여 주고 효과를 측정하며 부정 이용을 막기 위해 IP 주소(대략적인 위치를 추정할 수 있음), 기기와 앱 정보, 광고 식별자, 광고 조회와 클릭, 오류와 성능 정보를 처리할 수 있습니다.</p>
            <p>RUDA LABS는 Google에 개인 맞춤이 아닌 광고만 요청합니다. 이 경우에도 횟수 제한, 집계, 부정 이용 방지를 위해 식별자가 쓰일 수 있습니다. 광고 식별자는 기기 설정에서 재설정하거나 삭제할 수 있습니다. 자세한 내용: <a href="https://policies.google.com/technologies/partner-sites?hl=ko">Google이 파트너 앱의 정보를 사용하는 방법</a>.</p>
            <h3>4. 인앱결제 (모바일 앱)</h3>
            <p>광고 제거, 시작 세트, 코인을 살 수 있습니다. 결제는 Apple App Store 또는 Google Play가 처리하며, RUDA LABS는 카드 번호 같은 결제 수단 정보를 받지 않습니다. 앱은 상품을 지급하고 중복 지급을 막기 위해 스토어의 결제 확인 번호를 기기에 저장합니다. 환불은 각 스토어의 정책을 따릅니다.</p>
            <h3>5. 웹 버전 접속 처리</h3>
            <p>웹 버전은 Vercel의 호스팅 서비스로 제공됩니다. 페이지를 전송하고 보안을 유지하는 과정에서 호스팅 업체가 IP 주소, 브라우저 종류 등 기본 접속 정보를 처리할 수 있습니다. RUDA LABS는 이 정보로 이용자를 식별하거나 추적하지 않습니다.</p>
            <h3>6. 어린이의 개인정보</h3>
            <p>Capybara Town과 Hedgehog Town은 어린이를 위한 키즈 앱으로, 광고가 없고 하나뿐인 인앱결제는 보호자 확인을 거쳐야 합니다. 그 밖의 앱은 모든 연령이 즐길 수 있는 일반 이용자용 게임이며, 만 14세 미만 어린이를 주 대상으로 하지 않습니다. RUDA LABS는 어느 앱에서도 어린이의 개인정보를 알면서 수집하지 않습니다. 자녀의 정보에 관해 궁금한 점이 있으면 아래 주소로 연락해 주세요. 채팅처럼 다른 이용자와 소통하는 기능은 없습니다.</p>
            <h3>7. 이용자의 권리, 방침의 변경과 문의</h3>
            <p>개인정보의 열람, 정정, 삭제를 요청하거나 궁금한 점을 물어보시려면 <a href="mailto:support@rudalabs.com">support@rudalabs.com</a>으로 연락해 주세요. 내용이 바뀌면 이 페이지에 새 시행일과 함께 알려 드립니다.</p>
          </div>
        </section>
        <section id="en" lang="en" data-default={shownFirst('en')}>
          <div className="policy-side">
            <h2>Privacy Policy</h2>
            <p className="date">Effective date: January 2, 2027</p>
          </div>
          <div className="policy-body">
            <p className="sum">The general audience apps show ads through Google AdMob and offer in-app purchases. The kids apps show no ads and have a single purchase behind a parental gate. The web version has neither ads nor purchases. There are no accounts, and your game progress stays on your device.</p>
            <Audiences
              heading="Kids apps and general audience apps"
              kids={['Kids apps', 'Made for children. They show no ads at all, so there is no behavioral (interest-based) advertising and section 3 does not apply. The only in-app purchase is a one-time unlock of all content (unlock_all), and the purchase screen opens only after a parental gate.']}
              general={['General audience apps', 'Suitable for all ages but not directed to children. They show Google AdMob ads (section 3) and offer in-app purchases (section 4).']}
            />
            <h3>1. Information RUDA LABS collects</h3>
            <p>RUDA LABS runs no player accounts, no analytics and no server for game progress, and never asks for your name, contacts, photos or precise location. If you write to us, we use your email address and message only to answer you. In the mobile apps, the ad provider and the app stores described below process information themselves.</p>
            <h3>2. Game progress stored on your device</h3>
            <p>Coins, scores and records, the open game, things and boosters from the shop, achievements, daily challenges, the number of ads watched, the sound and language settings, and the products you bought with their receipt numbers are saved only on the device you play on (in the app&apos;s storage or in the browser). They are never sent to RUDA LABS. Deleting the app, or clearing this site&apos;s data in your browser, removes them from the device.</p>
            <h3>3. Ads (mobile apps)</h3>
            <p>The apps use Google AdMob. Rewarded ads play only when you choose them; a full-screen ad appears now and then after a finished game. To show and measure ads and to prevent fraud, Google may process your IP address (from which an approximate location can be estimated), device and app information, the advertising identifier, ad views and taps, and crash and performance data.</p>
            <p>RUDA LABS asks Google only for ads that are not personalized. Identifiers may still be used for these, to limit how often an ad is shown, for totals and against fraud. You can reset or delete the advertising identifier in the settings of your device. More: <a href="https://policies.google.com/technologies/partner-sites?hl=en">How Google uses information from sites or apps that use its services</a>.</p>
            <h3>4. In-app purchases (mobile apps)</h3>
            <p>You can buy the removal of ads, a starter pack and coins. The Apple App Store or Google Play handles the payment; RUDA LABS never receives your card number or other payment details. The app keeps the store&apos;s receipt number on your device to deliver what you bought and to deliver it only once. Refunds follow the rules of the store.</p>
            <h3>5. Connections to the web version</h3>
            <p>The web version is hosted by Vercel. To deliver the page and keep it secure, the hosting provider may process basic connection data, such as IP address and browser type. RUDA LABS does not use this data to identify or track anyone.</p>
            <h3>6. Children&apos;s privacy</h3>
            <p>Capybara Town and Hedgehog Town are kids apps: they show no ads, and their one purchase sits behind a parental gate. The other apps are games for a general audience, suitable for all ages but not directed to children under 13. RUDA LABS does not knowingly collect personal information from children in any of its apps. If you have a question about your child&apos;s information, please write to the address below. There is no chat or other way to contact other players.</p>
            <h3>7. Your rights, changes and contact</h3>
            <p>To ask for access to, correction or deletion of personal information, or to ask a question, write to <a href="mailto:support@rudalabs.com">support@rudalabs.com</a>. If this policy changes, we will post the new version on this page with a new effective date.</p>
          </div>
        </section>
        <section id="ja" lang="ja">
          <div className="policy-side">
            <h2>プライバシーポリシー</h2>
            <p className="date">施行日：2027年1月2日</p>
          </div>
          <div className="policy-body">
            <p className="sum">一般向けアプリではGoogle AdMobの広告を表示し、アプリ内課金を提供します。キッズ向けアプリには広告がなく、課金は保護者確認が必要な1つだけです。ウェブ版には広告も課金もありません。会員登録はなく、ゲームの記録はお使いの端末にのみ保存されます。</p>
            <Audiences
              heading="キッズ向けアプリと一般向けアプリ"
              kids={['キッズ向けアプリ', 'お子さま向けのアプリです。広告は一切表示しないため、行動ターゲティング広告（興味・関心に基づく広告）もなく、第3項は適用されません。アプリ内課金は、すべてのコンテンツを一度に開放する商品（unlock_all）1つだけで、保護者確認（ペアレンタルゲート）を通過しないと購入画面は開きません。']}
              general={['一般向けアプリ', '幅広い年齢の方が楽しめますが、お子さまを主な対象としたものではありません。Google AdMobの広告（第3項）とアプリ内課金（第4項）があります。']}
            />
            <h3>1. RUDA LABSが収集する情報</h3>
            <p>RUDA LABSは会員アカウント、分析ツール、ゲーム記録用のサーバーを運営しておらず、名前、連絡先、写真、正確な位置情報を求めることはありません。メールでお問い合わせいただいた場合、メールアドレスと内容は返信のためにのみ使用します。モバイルアプリでは、以下の広告会社とアプリストアが情報を直接処理します。</p>
            <h3>2. 端末に保存されるゲームの記録</h3>
            <p>コイン、スコアと記録、途中のゲーム、ショップで手に入れたものとブースター、実績、デイリーチャレンジ、広告を見た回数、音と言語の設定、購入した商品とその購入確認番号は、お使いの端末（アプリの保存領域またはブラウザ）にのみ保存され、RUDA LABSに送信されることはありません。アプリを削除するか、ブラウザでこのサイトのデータを消去すると、端末から削除されます。</p>
            <h3>3. 広告（モバイルアプリ）</h3>
            <p>アプリはGoogle AdMobを使用しています。リワード広告はご自身で選んだときだけ再生され、全画面広告はゲーム終了後にときどき表示されます。Googleは、広告の表示と効果測定、不正防止のために、IPアドレス（おおよその位置が推定される場合があります）、端末とアプリの情報、広告識別子、広告の表示とタップ、エラーや動作に関する情報を処理することがあります。</p>
            <p>RUDA LABSは、パーソナライズされていない広告のみをGoogleにリクエストします。その場合でも、表示回数の制限、集計、不正防止のために識別子が使われることがあります。広告識別子は端末の設定でリセットまたは削除できます。詳しくは<a href="https://policies.google.com/technologies/partner-sites?hl=ja">Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用</a>をご覧ください。</p>
            <h3>4. アプリ内課金（モバイルアプリ）</h3>
            <p>広告の削除、スタートセット、コインを購入できます。お支払いはApple App StoreまたはGoogle Playが処理し、RUDA LABSがカード番号などの支払い情報を受け取ることはありません。アプリは、商品をお渡しし、二重に付与しないために、ストアの購入確認番号を端末に保存します。返金は各ストアの規定に従います。</p>
            <h3>5. ウェブ版への接続</h3>
            <p>ウェブ版はVercelのホスティングサービスで提供されています。ページの配信と安全の維持のために、ホスティング事業者がIPアドレスやブラウザの種類などの基本的な接続情報を処理することがあります。RUDA LABSがこの情報で利用者を特定したり追跡したりすることはありません。</p>
            <h3>6. お子さまのプライバシー</h3>
            <p>Capybara TownとHedgehog Townはお子さま向けのキッズアプリで、広告はなく、1つだけの課金には保護者確認が必要です。そのほかのアプリは幅広い年齢の方に向けた一般向けのゲームで、13歳未満のお子さまを主な対象としたものではありません。RUDA LABSが、いずれのアプリでも、お子さまの個人情報をそれと知りながら収集することはありません。お子さまの情報についてのご質問は、下記のアドレスまでご連絡ください。チャットなど、ほかの利用者と連絡を取る機能はありません。</p>
            <h3>7. 利用者の権利、変更とお問い合わせ</h3>
            <p>個人情報の開示、訂正、削除のご請求やご質問は、<a href="mailto:support@rudalabs.com">support@rudalabs.com</a> までご連絡ください。内容が変わる場合は、新しい施行日とともにこのページでお知らせします。</p>
          </div>
        </section>
        <section id="zh" lang="zh-CN">
          <div className="policy-side">
            <h2>隐私政策</h2>
            <p className="date">生效日期：2027年1月2日</p>
          </div>
          <div className="policy-body">
            <p className="sum">面向一般大众的应用通过 Google AdMob 展示广告，并提供应用内购买。儿童应用没有广告，只有一项须经家长验证的应用内购买。网页版既没有广告，也没有购买。游戏无需注册账号，游戏记录只保存在您的设备上。</p>
            <Audiences
              heading="儿童应用与面向一般大众的应用"
              kids={['儿童应用', '专为儿童设计的应用。完全不展示广告，因此不存在基于行为（兴趣）的广告，第 3 条不适用。应用内购买只有一项：一次性解锁全部内容（unlock_all），并且须通过家长验证（Parental Gate）才能打开购买页面。']}
              general={['面向一般大众的应用', '适合各年龄段，但并非专门针对儿童。包含 Google AdMob 广告（第 3 条）和应用内购买（第 4 条）。']}
            />
            <h3>1. RUDA LABS 收集的信息</h3>
            <p>RUDA LABS 不设玩家账号，不使用分析工具，也没有保存游戏记录的服务器，不会索取您的姓名、联系人、照片或精确位置。如果您给我们发送邮件，我们只会将您的邮箱地址和邮件内容用于回复。在移动应用中，下述广告服务商和应用商店会自行处理相关信息。</p>
            <h3>2. 保存在设备上的游戏记录</h3>
            <p>金币、得分与纪录、未完成的游戏、商店中获得的物品和道具、成就、每日挑战、观看广告的次数、声音和语言设置，以及已购商品及其购买凭证编号，只保存在您所用的设备上（应用存储空间或浏览器），绝不会发送给 RUDA LABS。删除应用，或在浏览器中清除本网站的数据后，这些内容会从设备上删除。</p>
            <h3>3. 广告（移动应用）</h3>
            <p>应用使用 Google AdMob。激励广告只在您主动选择时播放；全屏广告会在一局游戏结束后偶尔出现。为了展示广告、衡量效果和防止欺诈，Google 可能会处理您的 IP 地址（可据此估算大致位置）、设备和应用信息、广告标识符、广告的展示与点击，以及崩溃和性能数据。</p>
            <p>RUDA LABS 只向 Google 请求非个性化广告。即便如此，为了限制展示次数、汇总统计和防止欺诈，仍可能使用标识符。您可以在设备设置中重置或删除广告标识符。详情请参阅：<a href="https://policies.google.com/technologies/partner-sites?hl=zh-CN">Google 如何使用来自使用其服务的网站或应用的信息</a>。</p>
            <h3>4. 应用内购买（移动应用）</h3>
            <p>您可以购买去除广告、新手礼包和金币。付款由 Apple App Store 或 Google Play 处理，RUDA LABS 不会收到您的银行卡号或其他付款信息。应用会在设备上保存商店的购买凭证编号，用于发放商品并避免重复发放。退款按照各商店的规定办理。</p>
            <h3>5. 网页版的连接</h3>
            <p>网页版由 Vercel 托管。为了传送页面和维护安全，托管服务商可能会处理 IP 地址、浏览器类型等基本连接信息。RUDA LABS 不会利用这些信息识别或跟踪任何人。</p>
            <h3>6. 儿童隐私</h3>
            <p>Capybara Town 和 Hedgehog Town 是儿童应用：没有广告，唯一的一项购买须经家长验证。其他应用面向一般大众，适合各年龄段，但并非专门针对 14 岁以下儿童。RUDA LABS 不会在任何应用中于知情的情况下收集儿童的个人信息。如果您对孩子的信息有疑问，请通过下方邮箱联系我们。游戏没有聊天等与其他玩家联系的功能。</p>
            <h3>7. 您的权利、变更与联系方式</h3>
            <p>如需查阅、更正或删除个人信息，或有任何疑问，请发送邮件至 <a href="mailto:support@rudalabs.com">support@rudalabs.com</a>。如果本政策有变更，我们会在本页面公布新版本和新的生效日期。</p>
          </div>
        </section>
        <section id="es" lang="es">
          <div className="policy-side">
            <h2>Política de privacidad</h2>
            <p className="date">Fecha de entrada en vigor: 2 de enero de 2027</p>
          </div>
          <div className="policy-body">
            <p className="sum">Las aplicaciones para el público general muestran anuncios de Google AdMob y ofrecen compras dentro de la aplicación. Las aplicaciones infantiles no muestran anuncios y tienen una única compra, protegida por un control parental. La versión web no tiene ni anuncios ni compras. No hay cuentas, y tu progreso se queda en tu dispositivo.</p>
            <Audiences
              heading="Aplicaciones infantiles y aplicaciones para el público general"
              kids={['Aplicaciones infantiles', 'Pensadas para niños y niñas. No muestran ningún anuncio, así que no hay publicidad basada en el comportamiento ni en los intereses, y la sección 3 no se aplica. La única compra dentro de la aplicación desbloquea todo el contenido de una vez (unlock_all), y la pantalla de compra solo se abre tras superar un control parental.']}
              general={['Aplicaciones para el público general', 'Aptas para todas las edades, pero no dirigidas a menores. Muestran anuncios de Google AdMob (sección 3) y ofrecen compras dentro de la aplicación (sección 4).']}
            />
            <h3>1. Información que recopila RUDA LABS</h3>
            <p>RUDA LABS no tiene cuentas de jugador, herramientas de análisis ni un servidor para el progreso del juego, y nunca te pide el nombre, los contactos, las fotos ni la ubicación exacta. Si nos escribes, usamos tu dirección de correo y tu mensaje solo para responderte. En las aplicaciones móviles, el proveedor de anuncios y las tiendas que se describen abajo tratan información por su cuenta.</p>
            <h3>2. Progreso guardado en tu dispositivo</h3>
            <p>Las monedas, las puntuaciones y los récords, la partida abierta, los objetos y las ayudas de la tienda, los logros, los retos del día, el número de anuncios vistos, los ajustes de sonido e idioma, y los productos que has comprado con su número de recibo se guardan solo en tu dispositivo (en el almacenamiento de la aplicación o en el navegador). Nunca se envían a RUDA LABS. Si borras la aplicación o los datos de este sitio en el navegador, se eliminan del dispositivo.</p>
            <h3>3. Anuncios (aplicaciones móviles)</h3>
            <p>Las aplicaciones usan Google AdMob. Los anuncios con premio solo se reproducen cuando tú lo eliges; de vez en cuando aparece un anuncio a pantalla completa al terminar una partida. Para mostrar y medir los anuncios y evitar el fraude, Google puede tratar tu dirección IP (con la que se puede estimar una ubicación aproximada), información del dispositivo y de la aplicación, el identificador de publicidad, los anuncios vistos y pulsados, y datos de errores y rendimiento.</p>
            <p>RUDA LABS solo pide a Google anuncios no personalizados. Aun así, pueden usarse identificadores para limitar cuántas veces se muestra un anuncio, para estadísticas globales y contra el fraude. Puedes restablecer o eliminar el identificador de publicidad en los ajustes de tu dispositivo. Más información: <a href="https://policies.google.com/technologies/partner-sites?hl=es">Cómo utiliza Google la información de los sitios web o las aplicaciones que usan sus servicios</a>.</p>
            <h3>4. Compras dentro de la aplicación (aplicaciones móviles)</h3>
            <p>Puedes comprar la eliminación de los anuncios, un pack de inicio y monedas. El pago lo gestiona Apple App Store o Google Play; RUDA LABS nunca recibe tu número de tarjeta ni otros datos de pago. La aplicación guarda en tu dispositivo el número de recibo de la tienda para entregarte lo que has comprado y hacerlo una sola vez. Los reembolsos siguen las normas de cada tienda.</p>
            <h3>5. Conexión con la versión web</h3>
            <p>La versión web está alojada en Vercel. Para entregar la página y mantenerla segura, el proveedor de alojamiento puede tratar datos básicos de conexión, como la dirección IP y el tipo de navegador. RUDA LABS no usa estos datos para identificar ni seguir a nadie.</p>
            <h3>6. Privacidad de los menores</h3>
            <p>Capybara Town y Hedgehog Town son aplicaciones infantiles: no muestran anuncios y su única compra está protegida por un control parental. Las demás aplicaciones son juegos para el público general: aptos para todas las edades, pero no dirigidos a menores de 13 años. RUDA LABS no recopila a sabiendas información personal de menores en ninguna de sus aplicaciones. Si tienes alguna pregunta sobre la información de tu hijo o hija, escribe a la dirección de abajo. No hay chat ni otra forma de contactar con otros jugadores.</p>
            <h3>7. Tus derechos, cambios y contacto</h3>
            <p>Para solicitar el acceso, la corrección o la eliminación de información personal, o para hacer una pregunta, escribe a <a href="mailto:support@rudalabs.com">support@rudalabs.com</a>. Si esta política cambia, publicaremos la nueva versión en esta página con una nueva fecha.</p>
          </div>
        </section>
        <section id="fr" lang="fr">
          <div className="policy-side">
            <h2>Politique de confidentialité</h2>
            <p className="date">Date d’entrée en vigueur : 2 janvier 2027</p>
          </div>
          <div className="policy-body">
            <p className="sum">Les applications grand public affichent des publicités Google AdMob et proposent des achats intégrés. Les applications pour enfants n’affichent aucune publicité et n’ont qu’un seul achat, protégé par un contrôle parental. La version web n’a ni publicités ni achats. Il n’y a pas de compte, et ta progression reste sur ton appareil.</p>
            <Audiences
              heading="Applications pour enfants et applications grand public"
              kids={['Applications pour enfants', 'Conçues pour les enfants. Elles n’affichent aucune publicité : il n’y a donc pas de publicité comportementale (ciblée par centres d’intérêt) et la section 3 ne s’applique pas. Le seul achat intégré débloque tout le contenu en une fois (unlock_all), et l’écran d’achat ne s’ouvre qu’après un contrôle parental.']}
              general={['Applications grand public', 'Adaptées à tous les âges, mais pas destinées spécifiquement aux enfants. Elles affichent des publicités Google AdMob (section 3) et proposent des achats intégrés (section 4).']}
            />
            <h3>1. Données collectées par RUDA LABS</h3>
            <p>RUDA LABS n’a ni comptes de joueurs, ni outil d’analyse, ni serveur pour la progression du jeu, et ne demande jamais ton nom, tes contacts, tes photos ou ta position précise. Si tu nous écris, nous utilisons ton adresse e-mail et ton message uniquement pour te répondre. Dans les applications mobiles, la régie publicitaire et les boutiques décrites ci-dessous traitent elles-mêmes des données.</p>
            <h3>2. Progression enregistrée sur ton appareil</h3>
            <p>Les pièces, les scores et les records, la partie en cours, les objets et les bonus de la boutique, les succès, les défis du jour, le nombre de publicités vues, les réglages du son et de la langue, ainsi que les produits achetés avec leur numéro de reçu sont enregistrés uniquement sur ton appareil (dans le stockage de l’application ou dans le navigateur). Ils ne sont jamais envoyés à RUDA LABS. Supprimer l’application, ou effacer les données de ce site dans le navigateur, les retire de l’appareil.</p>
            <h3>3. Publicités (applications mobiles)</h3>
            <p>Les applications utilisent Google AdMob. Les publicités récompensées ne se lancent que si tu le choisis ; une publicité plein écran apparaît de temps en temps après une partie terminée. Pour afficher et mesurer les publicités et empêcher la fraude, Google peut traiter ton adresse IP (qui permet d’estimer une position approximative), des informations sur l’appareil et l’application, l’identifiant publicitaire, les publicités vues et touchées, ainsi que des données d’erreur et de performance.</p>
            <p>RUDA LABS ne demande à Google que des publicités non personnalisées. Des identifiants peuvent tout de même servir à limiter le nombre d’affichages, à établir des totaux et à lutter contre la fraude. Tu peux réinitialiser ou supprimer l’identifiant publicitaire dans les réglages de ton appareil. En savoir plus : <a href="https://policies.google.com/technologies/partner-sites?hl=fr">Comment Google utilise les informations provenant de sites ou d’applications qui utilisent ses services</a>.</p>
            <h3>4. Achats intégrés (applications mobiles)</h3>
            <p>Tu peux acheter le retrait des publicités, un pack de départ et des pièces. Le paiement est géré par l’Apple App Store ou Google Play ; RUDA LABS ne reçoit jamais ton numéro de carte ni d’autres données de paiement. L’application garde sur ton appareil le numéro de reçu de la boutique pour te remettre ton achat, et une seule fois. Les remboursements suivent les règles de chaque boutique.</p>
            <h3>5. Connexion à la version web</h3>
            <p>La version web est hébergée par Vercel. Pour fournir la page et assurer sa sécurité, l’hébergeur peut traiter des données de connexion de base, comme l’adresse IP et le type de navigateur. RUDA LABS n’utilise pas ces données pour identifier ou suivre qui que ce soit.</p>
            <h3>6. Vie privée des enfants</h3>
            <p>Capybara Town et Hedgehog Town sont des applications pour enfants : elles n’affichent aucune publicité et leur seul achat est protégé par un contrôle parental. Les autres applications sont des jeux grand public : ils conviennent à tous les âges, mais ne sont pas destinés spécifiquement aux enfants de moins de 13 ans. RUDA LABS ne collecte sciemment de données personnelles d’enfants dans aucune de ses applications. Pour toute question sur les données de ton enfant, écris à l’adresse ci-dessous. Il n’y a ni chat ni autre moyen de contacter d’autres joueurs.</p>
            <h3>7. Tes droits, modifications et contact</h3>
            <p>Pour demander l’accès à des données personnelles, leur correction ou leur suppression, ou pour poser une question, écris à <a href="mailto:support@rudalabs.com">support@rudalabs.com</a>. Si cette politique change, la nouvelle version sera publiée sur cette page avec une nouvelle date.</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>{t.privacy.footerContact}</p>
        <a className="foot-mail" href={`mailto:${studio.email}`}>
          {studio.email}
        </a>
        <div className="foot-end">
          <span>© 2027 {studio.name}</span>
          <Link href={home}>{t.privacy.home}</Link>
        </div>
      </footer>
    </div>
  );
}
