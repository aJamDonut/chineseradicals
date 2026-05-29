// --- Service Worker registration for offline support ---
if ('serviceWorker' in navigator) {
  document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('offlineBtn');
    if (btn) {
      btn.addEventListener('click', function() {
        navigator.serviceWorker.register('./sw.js').then(reg => {
          alert('Offline mode enabled! This app will now work without a network connection. You can also bookmark it on your phone to work like an app.');
        }).catch(err => {
          alert('Failed to enable offline mode: ' + err);
        });
      });
    }
  });
}
const RADICALS = [
  // Most common/learner-priority radicals first
  {n:30, r:'口', forms:['口'], p:'kǒu', c:'口', e:'mouth'},
  {n:9, r:'人', forms:['人','亻'], p:'rén', c:'人', e:'person'},
  {n:38, r:'女', forms:['女'], p:'nǚ', c:'女', e:'woman'},
  {n:75, r:'木', forms:['木'], p:'mù', c:'木', e:'tree'},
  {n:85, r:'水', forms:['水','氵','氺'], p:'shuǐ', c:'水', e:'water'},
  {n:86, r:'火', forms:['火','灬'], p:'huǒ', c:'火', e:'fire'},
  {n:61, r:'心', forms:['心','忄','⺗'], p:'xīn', c:'心', e:'heart'},
  {n:64, r:'手', forms:['手','扌','龵'], p:'shǒu', c:'手', e:'hand'},
  {n:109, r:'目', forms:['目'], p:'mù', c:'目', e:'eye'},
  {n:149, r:'言', forms:['言','讠'], p:'yán', c:'言', e:'speech'},
  {n:32, r:'土', forms:['土'], p:'tǔ', c:'土', e:'earth'},
  {n:74, r:'月', forms:['月','⺼'], p:'yuè', c:'月', e:'moon / meat form'},
  {n:42, r:'小', forms:['小','⺌','⺍'], p:'xiǎo', c:'小', e:'small'},
  {n:37, r:'大', forms:['大'], p:'dà', c:'大', e:'big'},
  {n:93, r:'牛', forms:['牛','牜'], p:'niú', c:'牛', e:'cow'},
  {n:94, r:'犬', forms:['犬','犭'], p:'quǎn', c:'犬', e:'dog'},
  {n:113, r:'示', forms:['示','礻'], p:'shì', c:'示', e:'spirit / show'},
  {n:72, r:'日', forms:['日'], p:'rì', c:'日', e:'sun'},
  {n:140, r:'艸', forms:['艸','艹'], p:'cǎo', c:'草', e:'grass'},
  {n:145, r:'衣', forms:['衣','衤'], p:'yī', c:'衣', e:'clothing'},
  {n:130, r:'肉', forms:['肉','⺼'], p:'ròu', c:'肉', e:'meat'},
  {n:122, r:'网', forms:['网','罒','罓'], p:'wǎng', c:'网', e:'net'},
  {n:147, r:'見', forms:['見','见'], p:'jiàn', c:'见', e:'see'},
  {n:157, r:'足', forms:['足','⻊'], p:'zú', c:'足', e:'foot'},
  {n:184, r:'食', forms:['食','飠','饣'], p:'shí', c:'食', e:'food'},
  {n:167, r:'金', forms:['金','钅'], p:'jīn', c:'金', e:'metal / gold'},
  {n:29, r:'又', forms:['又'], p:'yòu', c:'又', e:'again / right hand'},
  {n:39, r:'子', forms:['子'], p:'zǐ', c:'子', e:'child'},
  {n:41, r:'寸', forms:['寸'], p:'cùn', c:'寸', e:'inch'},
  {n:48, r:'工', forms:['工'], p:'gōng', c:'工', e:'work'},
  {n:19, r:'力', forms:['力'], p:'lì', c:'力', e:'power'},
  {n:100, r:'生', forms:['生'], p:'shēng', c:'生', e:'life'},
  {n:132, r:'自', forms:['自'], p:'zì', c:'自', e:'self'},
  {n:158, r:'身', forms:['身'], p:'shēn', c:'身', e:'body'},
  {n:176, r:'面', forms:['面'], p:'miàn', c:'面', e:'face'},
  // ...rest of the radicals in original order...
  {n:1, r:'一', forms:['一'], p:'yī', c:'一', e:'one'}, {n:2, r:'丨', forms:['丨'], p:'gǔn', c:'丨', e:'line'},
  {n:3, r:'丶', forms:['丶'], p:'zhǔ', c:'丶', e:'dot'}, {n:4, r:'丿', forms:['丿'], p:'piě', c:'丿', e:'slash'},
  {n:5, r:'乙', forms:['乙','乚'], p:'yǐ', c:'乙', e:'second'}, {n:6, r:'亅', forms:['亅'], p:'jué', c:'亅', e:'hook'},
  {n:7, r:'二', forms:['二'], p:'èr', c:'二', e:'two'}, {n:8, r:'亠', forms:['亠'], p:'tóu', c:'亠', e:'lid'},
  {n:10, r:'儿', forms:['儿'], p:'ér', c:'儿', e:'legs'}, {n:11, r:'入', forms:['入'], p:'rù', c:'入', e:'enter'},
  {n:12, r:'八', forms:['八','丷'], p:'bā', c:'八', e:'eight'}, {n:13, r:'冂', forms:['冂'], p:'jiōng', c:'冂', e:'down box'},
  {n:14, r:'冖', forms:['冖'], p:'mì', c:'冖', e:'cover'}, {n:15, r:'冫', forms:['冫'], p:'bīng', c:'冰', e:'ice'},
  {n:16, r:'几', forms:['几'], p:'jī', c:'几', e:'table'}, {n:17, r:'凵', forms:['凵'], p:'kǎn', c:'凵', e:'open box'},
  {n:18, r:'刀', forms:['刀','刂','⺈'], p:'dāo', c:'刀', e:'knife'}, {n:20, r:'勹', forms:['勹'], p:'bāo', c:'包', e:'wrap'},
  {n:21, r:'匕', forms:['匕'], p:'bǐ', c:'匕', e:'spoon'}, {n:22, r:'匚', forms:['匚'], p:'fāng', c:'匚', e:'box'},
  {n:23, r:'匸', forms:['匸'], p:'xì', c:'匸', e:'hiding enclosure'}, {n:24, r:'十', forms:['十'], p:'shí', c:'十', e:'ten'},
  {n:25, r:'卜', forms:['卜'], p:'bǔ', c:'卜', e:'divination'}, {n:26, r:'卩', forms:['卩','㔾'], p:'jié', c:'卩', e:'seal'},
  {n:27, r:'厂', forms:['厂'], p:'hǎn', c:'厂', e:'cliff'}, {n:28, r:'厶', forms:['厶'], p:'sī', c:'厶', e:'private'},
  {n:31, r:'囗', forms:['囗'], p:'wéi', c:'囗', e:'enclosure'}, {n:33, r:'士', forms:['士'], p:'shì', c:'士', e:'scholar'},
  {n:34, r:'夂', forms:['夂'], p:'zhǐ', c:'夂', e:'go'}, {n:35, r:'夊', forms:['夊'], p:'suī', c:'夊', e:'go slowly'},
  {n:36, r:'夕', forms:['夕'], p:'xī', c:'夕', e:'evening'}, {n:40, r:'宀', forms:['宀'], p:'mián', c:'宀', e:'roof'},
  {n:43, r:'尢', forms:['尢','尣'], p:'wāng', c:'尢', e:'lame'}, {n:44, r:'尸', forms:['尸'], p:'shī', c:'尸', e:'corpse'},
  {n:45, r:'屮', forms:['屮'], p:'chè', c:'屮', e:'sprout'}, {n:46, r:'山', forms:['山'], p:'shān', c:'山', e:'mountain'},
  {n:47, r:'巛', forms:['巛','川'], p:'chuān', c:'川', e:'river'}, {n:49, r:'己', forms:['己','已','巳'], p:'jǐ', c:'己', e:'self'},
  {n:50, r:'巾', forms:['巾'], p:'jīn', c:'巾', e:'cloth'}, {n:51, r:'干', forms:['干'], p:'gān', c:'干', e:'dry'},
  {n:52, r:'幺', forms:['幺'], p:'yāo', c:'幺', e:'short thread'}, {n:53, r:'广', forms:['广'], p:'guǎng', c:'广', e:'dotted cliff'},
  {n:54, r:'廴', forms:['廴'], p:'yǐn', c:'廴', e:'long stride'}, {n:55, r:'廾', forms:['廾'], p:'gǒng', c:'廾', e:'two hands'},
  {n:56, r:'弋', forms:['弋'], p:'yì', c:'弋', e:'shoot'}, {n:57, r:'弓', forms:['弓'], p:'gōng', c:'弓', e:'bow'},
  {n:58, r:'彐', forms:['彐','彑'], p:'jì', c:'彐', e:'snout'}, {n:59, r:'彡', forms:['彡'], p:'shān', c:'彡', e:'bristle'},
  {n:60, r:'彳', forms:['彳'], p:'chì', c:'彳', e:'step'}, {n:62, r:'戈', forms:['戈'], p:'gē', c:'戈', e:'halberd'},
  {n:63, r:'戶', forms:['戶','户','戸'], p:'hù', c:'户', e:'door'}, {n:65, r:'支', forms:['支'], p:'zhī', c:'支', e:'branch'},
  {n:66, r:'攴', forms:['攴','攵'], p:'pū', c:'攴', e:'rap / tap'}, {n:67, r:'文', forms:['文'], p:'wén', c:'文', e:'script'},
  {n:68, r:'斗', forms:['斗'], p:'dǒu', c:'斗', e:'dipper'}, {n:69, r:'斤', forms:['斤'], p:'jīn', c:'斤', e:'axe'},
  {n:70, r:'方', forms:['方'], p:'fāng', c:'方', e:'square / direction'}, {n:71, r:'无', forms:['无','旡'], p:'wú', c:'无', e:'not'},
  {n:73, r:'曰', forms:['曰'], p:'yuē', c:'曰', e:'say'}, {n:76, r:'欠', forms:['欠'], p:'qiàn', c:'欠', e:'lack / yawn'},
  {n:77, r:'止', forms:['止'], p:'zhǐ', c:'止', e:'stop'}, {n:78, r:'歹', forms:['歹','歺'], p:'dǎi', c:'歹', e:'death'},
  {n:79, r:'殳', forms:['殳'], p:'shū', c:'殳', e:'weapon'}, {n:80, r:'毋', forms:['毋','母'], p:'wú', c:'毋', e:'do not'},
  {n:81, r:'比', forms:['比'], p:'bǐ', c:'比', e:'compare'}, {n:82, r:'毛', forms:['毛'], p:'máo', c:'毛', e:'fur'},
  {n:83, r:'氏', forms:['氏'], p:'shì', c:'氏', e:'clan'}, {n:84, r:'气', forms:['气'], p:'qì', c:'气', e:'steam / air'},
  {n:87, r:'爪', forms:['爪','爫'], p:'zhǎo', c:'爪', e:'claw'}, {n:88, r:'父', forms:['父'], p:'fù', c:'父', e:'father'},
  {n:89, r:'爻', forms:['爻'], p:'yáo', c:'爻', e:'lines / mix'}, {n:90, r:'爿', forms:['爿'], p:'pán', c:'爿', e:'split wood'},
  {n:91, r:'片', forms:['片'], p:'piàn', c:'片', e:'slice'}, {n:92, r:'牙', forms:['牙'], p:'yá', c:'牙', e:'tooth'},
  {n:95, r:'玄', forms:['玄'], p:'xuán', c:'玄', e:'dark / mysterious'}, {n:96, r:'玉', forms:['玉','王','玊'], p:'yù', c:'玉', e:'jade'},
  {n:97, r:'瓜', forms:['瓜'], p:'guā', c:'瓜', e:'melon'}, {n:98, r:'瓦', forms:['瓦'], p:'wǎ', c:'瓦', e:'tile'},
  {n:99, r:'甘', forms:['甘'], p:'gān', c:'甘', e:'sweet'}, {n:101, r:'用', forms:['用'], p:'yòng', c:'用', e:'use'},
  {n:102, r:'田', forms:['田'], p:'tián', c:'田', e:'field'}, {n:103, r:'疋', forms:['疋'], p:'pǐ', c:'疋', e:'bolt of cloth'},
  {n:104, r:'疒', forms:['疒'], p:'nè', c:'疒', e:'sickness'}, {n:105, r:'癶', forms:['癶'], p:'bō', c:'癶', e:'footsteps'},
  {n:106, r:'白', forms:['白'], p:'bái', c:'白', e:'white'}, {n:107, r:'皮', forms:['皮'], p:'pí', c:'皮', e:'skin'},
  {n:108, r:'皿', forms:['皿'], p:'mǐn', c:'皿', e:'dish'}, {n:110, r:'矛', forms:['矛'], p:'máo', c:'矛', e:'spear'},
  {n:111, r:'矢', forms:['矢'], p:'shǐ', c:'矢', e:'arrow'}, {n:112, r:'石', forms:['石'], p:'shí', c:'石', e:'stone'},
  {n:114, r:'禸', forms:['禸'], p:'róu', c:'禸', e:'track'}, {n:115, r:'禾', forms:['禾'], p:'hé', c:'禾', e:'grain'},
  {n:116, r:'穴', forms:['穴'], p:'xué', c:'穴', e:'cave'}, {n:117, r:'立', forms:['立'], p:'lì', c:'立', e:'stand'},
  {n:118, r:'竹', forms:['竹','⺮'], p:'zhú', c:'竹', e:'bamboo'}, {n:119, r:'米', forms:['米'], p:'mǐ', c:'米', e:'rice'},
  {n:120, r:'糸', forms:['糸','纟'], p:'mì', c:'糸', e:'silk'}, {n:121, r:'缶', forms:['缶'], p:'fǒu', c:'缶', e:'jar'},
  {n:123, r:'羊', forms:['羊','⺶','⺷'], p:'yáng', c:'羊', e:'sheep'}, {n:124, r:'羽', forms:['羽'], p:'yǔ', c:'羽', e:'feather'},
  {n:125, r:'老', forms:['老','耂'], p:'lǎo', c:'老', e:'old'}, {n:126, r:'而', forms:['而'], p:'ér', c:'而', e:'and / beard'},
  {n:127, r:'耒', forms:['耒'], p:'lěi', c:'耒', e:'plough'}, {n:128, r:'耳', forms:['耳'], p:'ěr', c:'耳', e:'ear'},
  {n:129, r:'聿', forms:['聿','肀'], p:'yù', c:'聿', e:'brush'}, {n:131, r:'臣', forms:['臣'], p:'chén', c:'臣', e:'minister'},
  {n:133, r:'至', forms:['至'], p:'zhì', c:'至', e:'arrive'}, {n:134, r:'臼', forms:['臼'], p:'jiù', c:'臼', e:'mortar'},
  {n:135, r:'舌', forms:['舌'], p:'shé', c:'舌', e:'tongue'}, {n:136, r:'舛', forms:['舛'], p:'chuǎn', c:'舛', e:'oppose'},
  {n:137, r:'舟', forms:['舟'], p:'zhōu', c:'舟', e:'boat'}, {n:138, r:'艮', forms:['艮'], p:'gèn', c:'艮', e:'stopping'},
  {n:139, r:'色', forms:['色'], p:'sè', c:'色', e:'color'}, {n:141, r:'虍', forms:['虍'], p:'hū', c:'虍', e:'tiger'},
  {n:142, r:'虫', forms:['虫'], p:'chóng', c:'虫', e:'insect'}, {n:143, r:'血', forms:['血'], p:'xuè', c:'血', e:'blood'},
  {n:144, r:'行', forms:['行'], p:'xíng', c:'行', e:'walk'}, {n:146, r:'襾', forms:['襾','覀','西'], p:'yà', c:'襾', e:'cover'},
  {n:148, r:'角', forms:['角'], p:'jiǎo', c:'角', e:'horn'}, {n:150, r:'谷', forms:['谷'], p:'gǔ', c:'谷', e:'valley'},
  {n:151, r:'豆', forms:['豆'], p:'dòu', c:'豆', e:'bean'}, {n:152, r:'豕', forms:['豕'], p:'shǐ', c:'豕', e:'pig'},
  {n:153, r:'豸', forms:['豸'], p:'zhì', c:'豸', e:'badger'}, {n:154, r:'貝', forms:['貝','贝'], p:'bèi', c:'贝', e:'shell / money'},
  {n:155, r:'赤', forms:['赤'], p:'chì', c:'赤', e:'red'}, {n:156, r:'走', forms:['走'], p:'zǒu', c:'走', e:'run / walk'},
  {n:159, r:'車', forms:['車','车'], p:'chē', c:'车', e:'cart / vehicle'}, {n:160, r:'辛', forms:['辛'], p:'xīn', c:'辛', e:'bitter'},
  {n:161, r:'辰', forms:['辰'], p:'chén', c:'辰', e:'morning'}, {n:162, r:'辵', forms:['辵','辶','⻌'], p:'chuò', c:'辵', e:'walk / movement'},
  {n:163, r:'邑', forms:['邑','阝'], p:'yì', c:'邑', e:'city'}, {n:164, r:'酉', forms:['酉'], p:'yǒu', c:'酉', e:'wine'},
  {n:165, r:'釆', forms:['釆'], p:'biàn', c:'釆', e:'distinguish'}, {n:166, r:'里', forms:['里'], p:'lǐ', c:'里', e:'village / mile'},
  {n:168, r:'長', forms:['長','长'], p:'cháng', c:'长', e:'long'}, {n:169, r:'門', forms:['門','门'], p:'mén', c:'门', e:'gate'},
  {n:170, r:'阜', forms:['阜','阝'], p:'fù', c:'阜', e:'mound'}, {n:171, r:'隶', forms:['隶'], p:'lì', c:'隶', e:'slave / reach'},
  {n:172, r:'隹', forms:['隹'], p:'zhuī', c:'隹', e:'short-tailed bird'}, {n:173, r:'雨', forms:['雨'], p:'yǔ', c:'雨', e:'rain'},
  {n:174, r:'青', forms:['青'], p:'qīng', c:'青', e:'blue-green'}, {n:175, r:'非', forms:['非'], p:'fēi', c:'非', e:'wrong / not'},
  {n:177, r:'革', forms:['革'], p:'gé', c:'革', e:'leather'}, {n:178, r:'韋', forms:['韋','韦'], p:'wéi', c:'韦', e:'tanned leather'},
  {n:179, r:'韭', forms:['韭'], p:'jiǔ', c:'韭', e:'leek'}, {n:180, r:'音', forms:['音'], p:'yīn', c:'音', e:'sound'},
  {n:181, r:'頁', forms:['頁','页'], p:'yè', c:'页', e:'page / head'}, {n:182, r:'風', forms:['風','风'], p:'fēng', c:'风', e:'wind'},
  {n:183, r:'飛', forms:['飛','飞'], p:'fēi', c:'飞', e:'fly'}, {n:185, r:'首', forms:['首'], p:'shǒu', c:'首', e:'head'},
  {n:186, r:'香', forms:['香'], p:'xiāng', c:'香', e:'fragrant'}, {n:187, r:'馬', forms:['馬','马'], p:'mǎ', c:'马', e:'horse'},
  {n:188, r:'骨', forms:['骨'], p:'gǔ', c:'骨', e:'bone'}, {n:189, r:'高', forms:['高'], p:'gāo', c:'高', e:'tall'},
  {n:190, r:'髟', forms:['髟'], p:'biāo', c:'髟', e:'long hair'}, {n:191, r:'鬥', forms:['鬥','斗'], p:'dòu', c:'鬥', e:'fight'},
  {n:192, r:'鬯', forms:['鬯'], p:'chàng', c:'鬯', e:'sacrificial wine'}, {n:193, r:'鬲', forms:['鬲'], p:'lì', c:'鬲', e:'cauldron'},
  {n:194, r:'鬼', forms:['鬼'], p:'guǐ', c:'鬼', e:'ghost'}, {n:195, r:'魚', forms:['魚','鱼'], p:'yú', c:'鱼', e:'fish'},
  {n:196, r:'鳥', forms:['鳥','鸟'], p:'niǎo', c:'鸟', e:'bird'}, {n:197, r:'鹵', forms:['鹵','卤'], p:'lǔ', c:'卤', e:'salt'},
  {n:198, r:'鹿', forms:['鹿'], p:'lù', c:'鹿', e:'deer'}, {n:199, r:'麥', forms:['麥','麦'], p:'mài', c:'麦', e:'wheat'},
  {n:200, r:'麻', forms:['麻'], p:'má', c:'麻', e:'hemp'}, {n:201, r:'黃', forms:['黃','黄'], p:'huáng', c:'黄', e:'yellow'},
  {n:202, r:'黍', forms:['黍'], p:'shǔ', c:'黍', e:'millet'}, {n:203, r:'黑', forms:['黑'], p:'hēi', c:'黑', e:'black'},
  {n:204, r:'黹', forms:['黹'], p:'zhǐ', c:'黹', e:'embroidery'}, {n:205, r:'黽', forms:['黽','黾'], p:'mǐn', c:'黾', e:'frog'},
  {n:206, r:'鼎', forms:['鼎'], p:'dǐng', c:'鼎', e:'tripod'}, {n:207, r:'鼓', forms:['鼓'], p:'gǔ', c:'鼓', e:'drum'},
  {n:208, r:'鼠', forms:['鼠'], p:'shǔ', c:'鼠', e:'rat'}, {n:209, r:'鼻', forms:['鼻'], p:'bí', c:'鼻', e:'nose'},
  {n:210, r:'齊', forms:['齊','齐'], p:'qí', c:'齐', e:'even'}, {n:211, r:'齒', forms:['齒','齿'], p:'chǐ', c:'齿', e:'tooth'},
  {n:212, r:'龍', forms:['龍','龙'], p:'lóng', c:'龙', e:'dragon'}, {n:213, r:'龜', forms:['龜','龟'], p:'guī', c:'龟', e:'turtle'},
  {n:214, r:'龠', forms:['龠'], p:'yuè', c:'龠', e:'flute'}
];

const STORE = 'radical-srs-v1';

let progress = JSON.parse(localStorage.getItem(STORE) || '{}');
let current = null;
let answerShown = false;
// Queue for cards marked as important (by pressing Important)
let importantQueue = JSON.parse(localStorage.getItem('radical-srs-important') || '[]');

const $ = id => document.getElementById(id);
const now = () => Date.now();
const day = 24 * 60 * 60 * 1000;

function state(card) {
  return progress[card.n] || { reps:0, ease:2.5, interval:0, due:0, lapses:0 };
}
function save() {
  localStorage.setItem(STORE, JSON.stringify(progress));
  localStorage.setItem('radical-srs-important', JSON.stringify(importantQueue));
}
function dueCards() {
  const mode = $('mode').value;
  let cards = RADICALS.filter(c => {
    const s = state(c);
    if (mode === 'all') return true;
    if (mode === 'new') return s.reps === 0;
    return s.due <= now();
  });
  cards.sort((a,b) => state(a).due - state(b).due);
  // Prepend importantQueue (in order), but only if card is still in the main queue
  const queueIds = new Set(cards.map(c => c.n));
  const important = importantQueue.filter(n => queueIds.has(n)).map(n => cards.find(c => c.n === n)).filter(Boolean);
  // Remove important cards from normal queue
  const rest = cards.filter(c => !importantQueue.includes(c.n));
  return important.concat(rest);
}
function pickCard(card) {
  current = card || dueCards()[0] || null;
  answerShown = false;
  render();
}

// Go back to the first card in the current queue
function backToStart() {
  const queue = dueCards();
  if (queue.length > 0) {
    current = queue[0];
    answerShown = false;
    // Hide answer and review actions if visible
    const answer = document.getElementById('answer');
    if (answer) answer.classList.remove('show');
    const reviewActions = document.getElementById('reviewActions');
    if (reviewActions) reviewActions.classList.remove('show');
    const showBtn = document.getElementById('showBtn');
    if (showBtn) showBtn.textContent = 'Show answer';
    render();
  }
}

// Skip to the next card in the current queue
function skipCard() {
  const queue = dueCards();
  if (!current || queue.length <= 1) return;
  // Find current index in queue
  const idx = queue.findIndex(c => c.n === current.n);
  // Pick next card, wrap if at end
  const nextIdx = (idx + 1) % queue.length;
  pickCard(queue[nextIdx]);
}
function renderStats() {
  const due = RADICALS.filter(c => state(c).due <= now()).length;
  const seen = RADICALS.filter(c => state(c).reps > 0).length;
  const mature = RADICALS.filter(c => state(c).interval >= 21).length;
  $('stats').innerHTML = `
    <span class="pill">Due: ${due}</span>
    <span class="pill">Seen: ${seen}/${RADICALS.length}</span>
    <span class="pill">Mature: ${mature}</span>`;
}
function render() {
  renderStats();
  const queue = dueCards();
  $('queueInfo').textContent = `${queue.length} card${queue.length === 1 ? '' : 's'} in this queue`;
  $('showWrap').style.display = current ? 'flex' : 'none';
  $('reviewActions').classList.toggle('show', false);
  $('showBtn').textContent = 'Show answer';

  if (!current) {
    $('study').innerHTML = `<div class="empty">No cards in this queue. Switch to “All cards” or reset progress.</div>`;
    return;
  }
  const s = state(current);

  // Side radical info mapping
  const sideRadicalInfo = {
    '氵': { p: 'shuǐ', c: '三点水', pinyinDesc: 'sān diǎn shuǐ' },
    '忄': { p: 'xīn', c: '竖心旁', pinyinDesc: 'shù xīn páng' },
    '扌': { p: 'shǒu', c: '提手旁', pinyinDesc: 'tí shǒu páng' },
    '亻': { p: 'rén', c: '单人旁', pinyinDesc: 'dān rén páng' },
    '讠': { p: 'yán', c: '言字旁', pinyinDesc: 'yán zì páng' },
    '饣': { p: 'shí', c: '食字旁', pinyinDesc: 'shí zì páng' },
    '纟': { p: 'mì', c: '绞丝旁', pinyinDesc: 'jiǎo sī páng' },
    '犭': { p: 'quǎn', c: '反犬旁', pinyinDesc: 'fǎn quǎn páng' },
    '钅': { p: 'jīn', c: '金字旁', pinyinDesc: 'jīn zì páng' },
    '衤': { p: 'yī', c: '衣字旁', pinyinDesc: 'yī zì páng' },
    '礻': { p: 'shì', c: '示字旁', pinyinDesc: 'shì zì páng' },
    '艹': { p: 'cǎo', c: '草字头', pinyinDesc: 'cǎo zì tóu' },
    '辶': { p: 'chuò', c: '走之底', pinyinDesc: 'zǒu zhī dǐ' },
    '阝': { p: 'fù/yì', c: '双耳旁', pinyinDesc: 'shuāng ěr páng' },
    '飠': { p: 'shí', c: '食字旁', pinyinDesc: 'shí zì páng' },
    '灬': { p: 'huǒ', c: '四点底', pinyinDesc: 'sì diǎn dǐ' },
    '⺗': { p: 'xīn', c: '心字底', pinyinDesc: 'xīn zì dǐ' },
    '⺮': { p: 'zhú', c: '竹字头', pinyinDesc: 'zhú zì tóu' },
    '⺌': { p: 'xiǎo', c: '小字头', pinyinDesc: 'xiǎo zì tóu' },
    '⺍': { p: 'xiǎo', c: '小字头', pinyinDesc: 'xiǎo zì tóu' },
    '⺼': { p: 'ròu', c: '肉字旁', pinyinDesc: 'ròu zì páng' },
    '⻊': { p: 'zú', c: '足字旁', pinyinDesc: 'zú zì páng' },
    '⻌': { p: 'chuò', c: '走之底', pinyinDesc: 'zǒu zhī dǐ' },
    '⺶': { p: 'yáng', c: '羊字头', pinyinDesc: 'yáng zì tóu' },
    '⺷': { p: 'yáng', c: '羊字头', pinyinDesc: 'yáng zì tóu' },
    '⺈': { p: 'dāo', c: '刀字旁', pinyinDesc: 'dāo zì páng' },
    '肀': { p: 'yù', c: '聿字旁', pinyinDesc: 'yù zì páng' }
  };

  // Find side radical(s) in forms (not the main radical)
  let sideInfo = '';
  for (const f of current.forms) {
    if (f !== current.r && sideRadicalInfo[f]) {
      const info = sideRadicalInfo[f];
      // Add English literal translation for pinyinDesc
      // Map of pinyinDesc to English literal
      const pinyinLiteralMap = {
        'sān diǎn shuǐ': '3 dots water',
        'shù xīn páng': 'vertical heart side',
        'tí shǒu páng': 'lift hand side',
        'dān rén páng': 'single person side',
        'yán zì páng': 'speech character side',
        'shí zì páng': 'food character side',
        'jiǎo sī páng': 'twisted silk side',
        'fǎn quǎn páng': 'reverse dog side',
        'jīn zì páng': 'metal character side',
        'yī zì páng': 'clothing character side',
        'shì zì páng': 'spirit/show character side',
        'cǎo zì tóu': 'grass character top',
        'zǒu zhī dǐ': 'walk component bottom',
        'shuāng ěr páng': 'double ear side',
        'sì diǎn dǐ': '4 dots bottom',
        'xīn zì dǐ': 'heart character bottom',
        'zhú zì tóu': 'bamboo character top',
        'xiǎo zì tóu': 'small character top',
        'ròu zì páng': 'meat character side',
        'zú zì páng': 'foot character side',
        'yáng zì tóu': 'sheep character top',
        'dāo zì páng': 'knife character side',
        'yù zì páng': 'brush character side',
      };
      const literal = pinyinLiteralMap[info.pinyinDesc] ? ` - ${pinyinLiteralMap[info.pinyinDesc]}` : '';
      sideInfo += `<div class="side-info">${f}：${info.p}，${info.c} <span class="side-pinyin">(${info.pinyinDesc}${literal})</span></div>`;
    }
  }

  $('study').innerHTML = `
    <div class="prompt">
      <div class="meta">Radical ${current.n} · reviews ${s.reps} · interval ${s.interval || 0} day${s.interval === 1 ? '' : 's'}</div>
      <div class="radical">${current.r}</div>
      <div class="forms">${current.forms.map(f => `<span class="form">${f}</span>`).join('')}</div>
    </div>
    <div class="answer" id="answer">
      <div class="pinyin">${current.p}</div>
      ${sideInfo}
      <div class="meaning">${current.c}</div>
      <div class="meta">${current.e} · forms: ${current.forms.join(' ')}</div>
    </div>`;
}
function showAnswer() {
  if (!current) return;
  answerShown = true;
  $('answer').classList.add('show');
  $('reviewActions').classList.add('show');
  $('showBtn').textContent = 'Hide answer';
}
function grade(g) {
  if (!current) return;
  const s = state(current);
  let ease = s.ease || 2.5;
  let interval = s.interval || 0;
  let due;
  if (g === 'again') {
    // Mark as important: add to importantQueue if not already present
    if (!importantQueue.includes(current.n)) {
      importantQueue.push(current.n);
      save(); // persist immediately
      // If important tab is open, refresh its contents
      const tabContent = document.getElementById('importantTabContent');
      if (tabContent && tabContent.style.display === 'block') {
        // Render important items as in the tabHandle.onclick logic
        if (importantQueue.length === 0) {
          tabContent.innerHTML = '<div style="color:#888">No important words marked.</div>';
        } else {
          tabContent.innerHTML = `<div class="browse" style="margin-top:0;max-height:none;height:100%;">` +
            importantQueue.map(n => {
              const card = RADICALS.find(c => c.n === n);
              if (!card) return '';
              return `<div class=\"mini important-mini\" data-n=\"${card.n}\"><div class=\"han\">${card.r}</div><small>${card.n}. ${card.p}</small><small>${card.e}</small></div>`;
            }).join('') + '</div>';
        }
        setTimeout(() => {
          document.querySelectorAll('.important-mini').forEach(el => {
            el.onclick = () => {
              const n = Number(el.getAttribute('data-n'));
              const card = RADICALS.find(c => c.n === n);
              if (card) {
                pickCard(card);
                tabContent.style.display = 'none';
                const tabHandle = document.getElementById('importantTabHandle');
                if (tabHandle) tabHandle.textContent = 'Show Important';
                const cardSection = document.querySelector('.card');
                if (cardSection) cardSection.scrollIntoView({behavior:'smooth', block:'start'});
              }
            };
          });
        }, 0);
      }
    }
    // Move to the next card in the queue
    const queue = dueCards();
    const idx = queue.findIndex(c => c.n === current.n);
    let nextIdx = (idx + 1) % queue.length;
    // If only one card, just re-pick it
    if (queue.length === 1) {
      pickCard(queue[0]);
    } else {
      pickCard(queue[nextIdx]);
    }
    return;
  } else if (g === 'hard') {
    ease = Math.max(1.3, ease - 0.15);
    interval = Math.max(1, Math.ceil(interval * 1.2));
    due = now() + 10 * 60 * 1000;
  } else if (g === 'good') {
    interval = interval === 0 ? 1 : Math.ceil(interval * ease);
    due = now() + interval * day;
  } else {
    ease = ease + 0.15;
    interval = interval === 0 ? 4 : Math.ceil(interval * ease * 1.3);
    due = now() + interval * day;
  }
  progress[current.n] = { reps: (s.reps || 0) + 1, ease, interval, due, lapses: s.lapses || 0 };
  // If card is graded (not important), remove from importantQueue if present
  importantQueue = importantQueue.filter(n => n !== current.n);
  save();
  pickCard();
}
function renderBrowse() {
  const q = $('search').value.trim().toLowerCase();
  const rows = RADICALS.filter(c => !q || [c.n, c.r, c.p, c.c, c.e, c.forms.join('')].join(' ').toLowerCase().includes(q));
  $('browse').innerHTML = rows.map(c => `<div class="mini" data-n="${c.n}"><div class="han">${c.r}</div><small>${c.n}. ${c.p}</small><small>${c.e}</small></div>`).join('');
  document.querySelectorAll('.mini').forEach(el => el.onclick = () => pickCard(RADICALS.find(c => c.n == el.dataset.n)));
}

$('showBtn').onclick = () => {
  if (answerShown) {
    answerShown = false;
    const answer = $('answer');
    if (answer) answer.classList.remove('show');
    $('reviewActions').classList.remove('show');
    $('showBtn').textContent = 'Show answer';
  } else {
    showAnswer();
  }
};
$('reviewActions').onclick = e => { const b = e.target.closest('button[data-grade]'); if (b) grade(b.dataset.grade); };
$('mode').onchange = () => pickCard();
$('resetBtn').onclick = () => { if (confirm('Clear all saved review progress?')) { progress = {}; save(); pickCard(); renderBrowse(); } };
$('search').oninput = renderBrowse;
$('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), progress }, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href:url, download:'radical-srs-progress.json' });
  a.click(); URL.revokeObjectURL(url);
};

document.addEventListener('keydown', e => {
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!answerShown) showAnswer(); }
  if (answerShown && ['1','2','3','4'].includes(e.key)) grade(['again','hard','good','easy'][Number(e.key)-1]);
});



// Button event listeners for new features
document.addEventListener('DOMContentLoaded', function() {
  if ($('skipBtn')) $('skipBtn').onclick = skipCard;
  if ($('backToStartBtn')) $('backToStartBtn').onclick = backToStart;
  // Reset importantQueue on mode change or reset
  if ($('mode')) $('mode').onchange = () => { importantQueue = []; save(); pickCard(); };
  if ($('resetBtn')) $('resetBtn').onclick = () => { if (confirm('Clear all saved review progress?')) { progress = {}; importantQueue = []; save(); pickCard(); renderBrowse(); } };

  // Important tab logic
  const tabHandle = document.getElementById('importantTabHandle');
  const tabContent = document.getElementById('importantTabContent');
  if (tabHandle && tabContent) {
    tabHandle.onclick = function() {
      if (tabContent.style.display === 'none') {
        // Show important words in order, clickable
        if (importantQueue.length === 0) {
          tabContent.innerHTML = '<div style="color:#888">No important words marked.</div>';
        } else {
          tabContent.innerHTML = `<div class="browse" style="margin-top:0;max-height:none;height:100%;">` +
            importantQueue.map(n => {
              const card = RADICALS.find(c => c.n === n);
              if (!card) return '';
              return `<div class=\"mini important-mini\" data-n=\"${card.n}\"><div class=\"han\">${card.r}</div><small>${card.n}. ${card.p}</small><small>${card.e}</small></div>`;
            }).join('') + '</div>';
        }
        tabContent.style.display = 'block';
        tabHandle.textContent = 'Hide Important';
        // Add click handlers to pick card
        setTimeout(() => {
          document.querySelectorAll('.important-mini').forEach(el => {
            el.onclick = () => {
              const n = Number(el.getAttribute('data-n'));
              const card = RADICALS.find(c => c.n === n);
              if (card) {
                pickCard(card);
                // Hide the important tab after picking
                tabContent.style.display = 'none';
                tabHandle.textContent = 'Show Important';
                // Scroll to top of card area for visibility
                const cardSection = document.querySelector('.card');
                if (cardSection) cardSection.scrollIntoView({behavior:'smooth', block:'start'});
              }
            };
          });
        }, 0);
      } else {
        tabContent.style.display = 'none';
        tabHandle.textContent = 'Show Important';
      }
    };
    // Start hidden
    tabContent.style.display = 'none';
  }
});

renderBrowse();
pickCard();
