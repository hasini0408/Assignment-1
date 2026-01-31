// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Swift Translator - Singlish to Sinhala Test Suite
 * 
 * Test Coverage:
 * - 24 Positive Functional Tests
 * - 10 Negative Functional Tests
 * - 1 UI Test
 * Total: 35 Test Cases
 */

/**
 * @param {import('@playwright/test').Page} page
 * @param {string} singlishText
 */
async function translateText(page, singlishText) {
  const inputBox = page.locator('textarea[placeholder*="Input Your Singlish Text"]');
  await inputBox.clear();
  await inputBox.fill(singlishText);
  
  const convertButton = page.locator('button').filter({ hasText: '' }).nth(1);
  await convertButton.click();
  
  await page.waitForTimeout(2000);
  
  const outputDiv = page.locator('.panel-title:has-text("Sinhala") + div.whitespace-pre-wrap');
  const translatedText = await outputDiv.textContent();
  
  return translatedText?.trim() || '';
}

test.describe('Swift Translator - Comprehensive Test Suite', () => {
  
  // ==================== UI TEST CASE (1) ====================
  test.describe('UI Tests', () => {
    
    test('UI-01: Verify all page elements and demonstrate translation', async ({ page, browserName }) => {
      console.log('🌐 Opening Swift Translator website...');
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000); // Pause to show the page
      
      console.log('✓ Page loaded successfully');
      
      // Check page title
      await expect(page).toHaveTitle(/Singlish.*English.*Translator/);
      console.log('✓ Page title verified');
      
      // Check main heading
      const heading = page.locator('text=Singlish ↔ English Translator');
      await expect(heading).toBeVisible();
      console.log('✓ Main heading visible');
      
      // Check input textarea exists
      const inputBox = page.locator('textarea[placeholder*="Input Your Singlish Text"]');
      await expect(inputBox).toBeVisible();
      await expect(inputBox).toBeEditable();
      console.log('✓ Input textarea verified');
      
      // Check output area exists
      const outputArea = page.locator('.panel-title:has-text("Sinhala")');
      await expect(outputArea).toBeVisible();
      console.log('✓ Output area verified');
      
      // Check convert button exists and is clickable
      const convertButton = page.locator('button').filter({ hasText: '' }).nth(1);
      await expect(convertButton).toBeVisible();
      await expect(convertButton).toBeEnabled();
      console.log('✓ Convert button verified');
      
      // Check clear button exists
      const clearButton = page.locator('button:has-text("Clear")');
      await expect(clearButton).toBeVisible();
      console.log('✓ Clear button verified');
      
      // Check Singlish touchpad/keyboard exists
      const touchpad = page.locator('text=Singlish Touchpad');
      await expect(touchpad).toBeVisible();
      console.log('✓ Singlish touchpad verified');
      
      // Check language selector dropdown exists
      const languageSelector = page.locator('select');
      await expect(languageSelector.first()).toBeVisible();
      console.log('✓ Language selector verified');
      
      console.log('\n🎬 DEMONSTRATION: Performing translation...\n');
      
      // Clear any existing text
      await inputBox.clear();
      await page.waitForTimeout(500);
      
      // Demonstrate Translation 1
      console.log('📝 Translation Demo 1:');
      const demo1Input = 'oyaa apee gedhara enavadha?';
      const demo1Expected = 'ඔයා අපේ ගෙදර එනවද?';
      
      console.log(`   Input: ${demo1Input}`);
      await inputBox.fill(demo1Input);
      await page.waitForTimeout(1000); // Pause to show input
      
      console.log('   🔄 Clicking translate button...');
      await convertButton.click();
      await page.waitForTimeout(2500); // Pause to show translation
      
      const outputDiv = page.locator('.panel-title:has-text("Sinhala") + div.whitespace-pre-wrap');
      const result1 = await outputDiv.textContent();
      console.log(`   Output: ${result1}`);
      expect(result1?.trim()).toBe(demo1Expected);
      console.log('   ✅ Translation 1 successful!\n');
      
      await page.waitForTimeout(1500);
      
      // Demonstrate Translation 2
      console.log('📝 Translation Demo 2:');
      const demo2Input = 'mama hodhai';
      const demo2Expected = 'මම හොදෛ';
      
      await inputBox.clear();
      await page.waitForTimeout(500);
      
      console.log(`   Input: ${demo2Input}`);
      await inputBox.fill(demo2Input);
      await page.waitForTimeout(1000);
      
      console.log('   🔄 Clicking translate button...');
      await convertButton.click();
      await page.waitForTimeout(2500);
      
      const result2 = await outputDiv.textContent();
      console.log(`   Output: ${result2}`);
      expect(result2?.trim()).toBe(demo2Expected);
      console.log('   ✅ Translation 2 successful!\n');
      
      await page.waitForTimeout(1500);
      
      // Demonstrate Translation 3
      console.log('📝 Translation Demo 3:');
      const demo3Input = 'ee mokakdha?';
      const demo3Expected = 'ඒ මොකක්ද?';
      
      await inputBox.clear();
      await page.waitForTimeout(500);
      
      console.log(`   Input: ${demo3Input}`);
      await inputBox.fill(demo3Input);
      await page.waitForTimeout(1000);
      
      console.log('   🔄 Clicking translate button...');
      await convertButton.click();
      await page.waitForTimeout(2500);
      
      const result3 = await outputDiv.textContent();
      console.log(`   Output: ${result3}`);
      expect(result3?.trim()).toBe(demo3Expected);
      console.log('   ✅ Translation 3 successful!\n');
      
      await page.waitForTimeout(1500);
      
      // Test Clear Button Functionality
      console.log('🧹 Testing Clear Button:');
      console.log('   Clicking clear button...');
      await clearButton.click();
      await page.waitForTimeout(1000);
      
      // Verify input is cleared
      const clearedInput = await inputBox.inputValue();
      expect(clearedInput).toBe('');
      console.log('   ✅ Input field cleared successfully!\n');
      
      await page.waitForTimeout(1000);
      
      // Final Summary
      console.log('═══════════════════════════════════════');
      console.log('📊 UI TEST SUMMARY:');
      console.log('═══════════════════════════════════════');
      console.log('✅ Page elements verified: 8');
      console.log('✅ Translations demonstrated: 3');
      console.log('✅ Clear button tested: 1');
      console.log('✅ Total validations: 12');
      console.log('═══════════════════════════════════════');
      console.log('🎉 UI Test Complete - All elements verified and translations demonstrated!');
      console.log('═══════════════════════════════════════\n');
      
      await page.waitForTimeout(1000);
    });
    
  });

  // ==================== POSITIVE TEST CASES (24) ====================
  test.describe('Positive Functional Tests - Valid Singlish Translations', () => {
    
    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
    });

    // Basic Greetings and Common Phrases
    test('PASS-01: Translate basic question -', async ({ page }) => {
      const result = await translateText(page, 'aayuboovan, kohomadha?');
      console.log('Input: aayuboovan, kohomadha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ආයුබෝවන්, කොහොමද?');
    });

    test('PASS-02: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'karuNaakara mata udhav karanna.');
      console.log('Input:karuNaakara mata udhav karanna.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('කරුණාකර මට උදව් කරන්න.');
    });

    test('PASS-03: Translate question - ', async ({ page }) => {
      const result = await translateText(page, 'adha magee kakul dheka hoDHAtama ridhenavaa.');
      console.log('Input: adha magee kakul dheka hoDHAtama ridhenavaa.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අද මගේ කකුල් දෙක හොඳටම රිදෙනවා.');
    });

    test('PASS-04: Translate question -', async ({ page }) => {
      const result = await translateText(page, 'mama oyaata dhenna oonee rupiyal siyayak dha?');
      console.log('Input: mama oyaata dhenna oonee rupiyal siyayak dha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මම ඔයාට දෙන්න ඕනේ රුපියල් සියයක් ද?');
    });

    test('PASS-05: Translate question - ', async ({ page }) => {
      const result = await translateText(page, 'oyaa harima lassanayi.');
      console.log('Input: oyaa harima lassanayi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඔයා හරිම ලස්සනයි.');
    });

    // Simple Statements
    test('PASS-06: Translate statement - ', async ({ page }) => {
      const result = await translateText(page, 'mama bath kanna kaemathi naehae.');
      console.log('Input: mama bath kanna kaemathi naehae.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
       expect(result).toBe('මම බත් කන්න කැමති නැහැ.');
    });

    test('PASS-07: Translate statement -', async ({ page }) => {
      const result = await translateText(page, 'mema sThaanayee kuNukasaLa nodhamanna.');
      console.log('Input: mema sThaanayee kuNukasaLa nodhamanna.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
     expect(result).toBe('මෙම ස්ථානයේ කුණුකසළ නොදමන්න.');
    });

    test('PASS-08: Translate statement - ', async ({ page }) => {
      const result = await translateText(page, 'api, oba siyalu dhenaavama saadharayen piLiganimu.');
      console.log('Input: api, oba siyalu dhenaavama saadharayen piLiganimu.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අපි, ඔබ සියලු දෙනාවම සාදරයෙන් පිළිගනිමු.');
    });

    test('PASS-09: Translate question - ', async ({ page }) => {
      const result = await translateText(page, 'ayiyee, mata ikmanin Email ekak evanavadha?');
      console.log('Input: ayiyee, mata ikmanin Email ekak evanavadha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
     expect(result).toBe('අයියේ, මට ඉක්මනින් Email එකක් එවනවද?');
    });

    test('PASS-10: Translate statement - ', async ({ page }) => {
      const result = await translateText(page, 'oba saemata suBha raathriyak veevaa.');
      console.log('Input: oba saemata suBha raathriyak veevaa.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඔබ සැමට සුභ රාත්‍රියක් වේවා.');
    });

    
    test('PASS-11: Translate time question - ', async ({ page }) => {
      const result = await translateText(page, 'mama wash ekak dhaagena ennam. harima mahansiyi.');
      console.log('Input: mama wash ekak dhaagena ennam. harima mahansiyi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මම wash එකක් දාගෙන එන්නම්. හරිම මහන්සියි.');
    });

    test('PASS-12: Translate action - ', async ({ page }) => {
      const result = await translateText(page, 'parisaraya apagee jiivithayata athYAvashYA dheyaki. pirisidhu vaayu, jalaya saha pRUThiviyen laebena sampath nomaethinam minisaata jiivathviima apahasu vee. adha vana vita parisara dhuuShaNaya vaediviima heethuven rooga saha svaaBhaavika vipath vaedivemin pavathii. ebaevin gas roopaNaya kiriima, kasaLa nisi lesa ivath kiriima saha svaaBhaavika sampath suraekiima apa siyallangee vagakiima vee. parisaraya raekagaeniimen apagee anaagatha parapuratath surakShitha lookayak uruma kara dhiya haeka.');
      console.log('Input: parisaraya apagee jiivithayata athYAvashYA dheyaki. pirisidhu vaayu, jalaya saha pRUThiviyen laebena sampath nomaethinam minisaata jiivathviima apahasu vee. adha vana vita parisara dhuuShaNaya vaediviima heethuven rooga saha svaaBhaavika vipath vaedivemin pavathii. ebaevin gas roopaNaya kiriima, kasaLa nisi lesa ivath kiriima saha svaaBhaavika sampath suraekiima apa siyallangee vagakiima vee. parisaraya raekagaeniimen apagee anaagatha parapuratath surakShitha lookayak uruma kara dhiya haeka.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('පරිසරය අපගේ ජීවිතයට අත්‍යවශ්‍ය දෙයකි. පිරිසිදු වායු, ජලය සහ පෘථිවියෙන් ලැබෙන සම්පත් නොමැතිනම් මිනිසාට ජීවත්වීම අපහසු වේ. අද වන විට පරිසර දූෂණය වැඩිවීම හේතුවෙන් රෝග සහ ස්වාභාවික විපත් වැඩිවෙමින් පවතී. එබැවින් ගස් රෝපණය කිරීම, කසළ නිසි ලෙස ඉවත් කිරීම සහ ස්වාභාවික සම්පත් සුරැකීම අප සියල්ලන්ගේ වගකීම වේ. පරිසරය රැකගැනීමෙන් අපගේ අනාගත පරපුරටත් සුරක්ෂිත ලෝකයක් උරුම කර දිය හැක.');
    });

    test('PASS-14: Translate - Village morning scene', async ({ page }) => {
  const result = await translateText(page, 'udhee ahasa paehaedhiliya. hiru eLiya kaDHAu matha babalayi. gammaanayee siyaludhenaama naegita gedhara vaeda araBAyi. asala paasalee Lamungee haDA shabdhaya aesee. kurullangee giithayath eyata ekathu vee. viidhi vala minisun hamuvethi. ovun "suBha udhaeesanak" kiyaa kaThaa karathi. kada saappu vivara vana athara gaehaeNu geval pirisidhu karathi. ovun rasa kaeema uyathi. kaeema vala suvadha saha mal vala suvadha ekata ekathu vee. bas raThayak ena haDA aesee. eya Lamayin paasalata raegena yayi. gaman karana minisun gamanaa gamanaya araBAthi. vaeda karana minisun hinaa vethi. sarala kathaa baha karathi. mee udhee kaalayee sarala suBhadhaayaka dhinayaka aaramBhayayi.');
  console.log('Input: udhee ahasa paehaedhiliya. hiru eLiya kaDHAu matha babalayi. gammaanayee siyaludhenaama naegita gedhara vaeda araBAyi. asala paasalee Lamungee haDA shabdhaya aesee. kurullangee giithayath eyata ekathu vee. viidhi vala minisun hamuvethi. ovun "suBha udhaeesanak" kiyaa kaThaa karathi. kada saappu vivara vana athara gaehaeNu geval pirisidhu karathi. ovun rasa kaeema uyathi. kaeema vala suvadha saha mal vala suvadha ekata ekathu vee. bas raThayak ena haDA aesee. eya Lamayin paasalata raegena yayi. gaman karana minisun gamanaa gamanaya araBAthi. vaeda karana minisun hinaa vethi. sarala kathaa baha karathi. mee udhee kaalayee sarala suBhadhaayaka dhinayaka aaramBhayayi.');
  console.log('Output:', result);
  
  expect(result).toMatch(/[\u0D80-\u0DFF]/);
  
  expect(result).toBe('උදේ අහස පැහැදිලිය. හිරු එළිය කඳෞ මත බබලයි. ගම්මානයේ සියලුදෙනාම නැගිට ගෙදර වැඩ අරඹයි. අසල පාසලේ ළමුන්ගේ හඬ ශබ්දය ඇසේ. කුරුල්ලන්ගේ ගීතයත් එයට එකතු වේ. වීදි වල මිනිසුන් හමුවෙති. ඔවුන් "සුභ උදෑසනක්" කියා කථා කරති. කඩ සාප්පු විවර වන අතර ගැහැණු ගෙවල් පිරිසිදු කරති. ඔවුන් රස කෑම උයති. කෑම වල සුවද සහ මල් වල සුවද එකට එකතු වේ. බස් රථයක් එන හඬ ඇසේ. එය ළමයින් පාසලට රැගෙන යයි. ගමන් කරන මිනිසුන් ගමනා ගමනය අරඹති. වැඩ කරන මිනිසුන් හිනා වෙති. සරල කතා බහ කරති. මේ උදේ කාලයේ සරල සුභදායක දිනයක ආරම්භයයි.');
});

    

    test('PASS-15: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'mama dhinapathaa udhaeesana 6.00ta avadhi velaa dhath maedhagena pirisidhu venavaa. inpasuva breakfast kaalaa school yanna suudhaanam vennemi. peravaru kaalaya paadam karana athara lunch kaalaa tikak viveeka gannavaa.');
      console.log('Input: mama dhinapathaa udhaeesana 6.00ta avadhi velaa dhath maedhagena pirisidhu venavaa. inpasuva breakfast kaalaa school yanna suudhaanam vennemi. peravaru kaalaya paadam karana athara lunch kaalaa tikak viveeka gannavaa.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මම දිනපතා උදෑසන 6.00ට අවදි වෙලා දත් මැදගෙන පිරිසිදු වෙනවා. ඉන්පසුව breakfast කාලා school යන්න සූදානම් වෙන්නෙමි. පෙරවරු කාලය පාඩම් කරන අතර lunch කාලා ටිකක් විවේක ගන්නවා.');
    });

    
    test('PASS-16: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'anee anee, magee note eka adha liyala dhenava kivvane machan. haebaeyi adha liyalaa dhunnee  naeththam mata aaya kavadhaavath oyaagen kisima udhavvak nam mata epaa. mama oyath ekka tharaha venavaa');
      console.log('Input: anee anee, magee note eka adha liyala dhenava kivvane machan. haebaeyi adha liyalaa dhunnee  naeththam mata aaya kavadhaavath oyaagen kisima udhavvak nam mata epaa. mama oyath ekka tharaha venavaa');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අනේ අනේ, මගේ note එක අද ලියල දෙනව කිව්වනෙ මචන්. හැබැයි අද ලියලා දුන්නේ  නැත්තම් මට ආය කවදාවත් ඔයාගෙන් කිසිම උදව්වක් නම් මට එපා. මම ඔයත් එක්ක තරහ වෙනවා');
    });

    test('PASS-17: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'adha vagee udhaeesanaka, mama gedhara sita viBhaagayata adhaaLa satahan sakas karamin sitiyaa. guruvarayaa kiyapu siyaluma vaedhagath karuNu mathaka thabaa gaeniimata uthsaaha karamin, mama saeema viShayama vaguvak saha notes ekak liyaa thiyaa gaththaa. mee kriyaava mata ithaa upakaarii veevi kiyalaa mama vishvaasa karanavaa.');
      console.log('Input: adha vagee udhaeesanaka, mama gedhara sita viBhaagayata adhaaLa satahan sakas karamin sitiyaa. guruvarayaa kiyapu siyaluma vaedhagath karuNu mathaka thabaa gaeniimata uthsaaha karamin, mama saeema viShayama vaguvak saha notes ekak liyaa thiyaa gaththaa. mee kriyaava mata ithaa upakaarii veevi kiyalaa mama vishvaasa karanavaa.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අද වගේ උදෑසනක, මම ගෙදර සිට විභාගයට අදාළ සටහන් සකස් කරමින් සිටියා. ගුරුවරයා කියපු සියලුම වැදගත් කරුණු මතක තබා ගැනීමට උත්සාහ කරමින්, මම සෑම විෂයම වගුවක් සහ notes එකක් ලියා තියා ගත්තා. මේ ක්‍රියාව මට ඉතා උපකාරී වේවි කියලා මම විශ්වාස කරනවා.');
    });

    
    test('PASS-18: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'igenumak saarThaka kara gaeniimata, nivaeradhi saelasum saha kaalaya kaLamanaakaraNaya karanna thiyenavaa. mama saeema dhavasakama magee aramuNu list ekak sakas kara, eevaa anugamanaya karami. mehema kaLoth vaeda kerena aakaaraya saha magee mathakaya godaak dhurata vaedi veevi kiyalaa mata hithenavaa. Please dheviyanee mata help karanna .');
      console.log('Input: igenumak saarThaka kara gaeniimata, nivaeradhi saelasum saha kaalaya kaLamanaakaraNaya karanna thiyenavaa. mama saeema dhavasakama magee aramuNu list ekak sakas kara, eevaa anugamanaya karami. mehema kaLoth vaeda kerena aakaaraya saha magee mathakaya godaak dhurata vaedi veevi kiyalaa mata hithenavaa. Please dheviyanee mata help karanna .');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඉගෙනුමක් සාර්ථක කර ගැනීමට, නිවැරදි සැලසුම් සහ කාලය කළමනාකරණය කරන්න තියෙනවා. මම සෑම දවසකම මගේ අරමුණු list එකක් සකස් කර, ඒවා අනුගමනය කරමි. මෙහෙම කළොත් වැඩ කෙරෙන ආකාරය සහ මගේ මතකය ගොඩාක් දුරට වැඩි වේවි කියලා මට හිතෙනවා. Please දෙවියනේ මට help කරන්න .');
});
    test('PASS-19: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'adha mata aahaara bohoo rasavath vunaa. mama healthy aahaara gaththaa. paLathuru saha hoDHA aahaara magee shariirayata saha manasata vadaath hoDHAyi.');
      console.log('Input: adha mata aahaara bohoo rasavath vunaa. mama healthy aahaara gaththaa. paLathuru saha hoDHA aahaara magee shariirayata saha manasata vadaath hoDHAyi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
    expect(result).toBe('අද මට ආහාර බොහෝ රසවත් වුනා. මම healthy ආහාර ගත්තා. පළතුරු සහ හොඳ ආහාර මගේ ශරීරයට සහ මනසට වඩාත් හොඳයි.');
    });

    test('PASS-20: Translate  - ', async ({ page }) => {
  const result = await translateText(page, 'mithuran ekka kathaa kiriimen mama sathutu vunaa. api ekata kriidaa kaLaa. ekinekaata udhav kaLaa. mithrathvaya magee dhavasa lassana karanavaa. magee mithuran maava haema velaavema hoDHAin theerum gannavaa. dhukak thibbaama eeka ovunta kiyanna puLuvan. sathutu velaavalath api ekata sinaasemu. mithuran innakota mata thanikamak dhaenennee naehae. ee nisaama mithrathvaya jiivithayata ithaa vaedhagathYA.');
  console.log('Input: mithuran ekka kathaa kiriimen mama sathutu vunaa. api ekata kriidaa kaLaa. ekinekaata udhav kaLaa. mithrathvaya magee dhavasa lassana karanavaa. magee mithuran maava haema velaavema hoDHAin theerum gannavaa. dhukak thibbaama eeka ovunta kiyanna puLuvan. sathutu velaavalath api ekata sinaasemu. mithuran innakota mata thanikamak dhaenennee naehae. ee nisaama mithrathvaya jiivithayata ithaa vaedhagathYA.');
  console.log('Output:', result);
  
  expect(result).toMatch(/[\u0D80-\u0DFF]/);
  
  expect(result).toBe('මිතුරන් එක්ක කතා කිරීමෙන් මම සතුටු වුනා. අපි එකට ක්‍රීඩා කළා. එකිනෙකාට උදව් කළා. මිත්‍රත්වය මගේ දවස ලස්සන කරනවා. මගේ මිතුරන් මාව හැම වෙලාවෙම හොඳෛන් තේරුම් ගන්නවා. දුකක් තිබ්බාම ඒක ඔවුන්ට කියන්න පුළුවන්. සතුටු වෙලාවලත් අපි එකට සිනාසෙමු. මිතුරන් ඉන්නකොට මට තනිකමක් දැනෙන්නේ නැහැ. ඒ නිසාම මිත්‍රත්වය ජීවිතයට ඉතා වැදගත්‍ය.');
});

    
    test('PASS-21: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'mama nivaseedhii movies balanavaa. kathaa poth kiyavanavaa. evaeni velaavala mata vinoodha saha sansun bava laebenavaa. mee vagee sathutubara velaavan magee jiivithayata sathutak gena enavaa.');
      console.log('Input: mama nivaseedhii movies balanavaa. kathaa poth kiyavanavaa. evaeni velaavala mata vinoodha saha sansun bava laebenavaa. mee vagee sathutubara velaavan magee jiivithayata sathutak gena enavaa.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මම නිවසේදී movies බලනවා. කතා පොත් කියවනවා. එවැනි වෙලාවල මට විනෝද සහ සන්සුන් බව ලැබෙනවා. මේ වගේ සතුටුබර වෙලාවන් මගේ ජීවිතයට සතුටක් ගෙන එනවා.');
    });

   test('PASS-22: Translate - ', async ({ page }) => {
  const result = await translateText(page, 'kriidaa kiriima magee sauKYAyata hoDHAyi. paasalee mithuran ekka api paapandhu, golf, hoo baaskatbool kriidaa karannemu. kriidaa valin shariiraya shakthimath venavaa, manasath sathutu venavaa.');
  console.log('Input: kriidaa kiriima magee sauKYAyata hoDHAyi. paasalee mithuran ekka api paapandhu, golf, hoo baaskatbool kriidaa karannemu. kriidaa valin shariiraya shakthimath venavaa, manasath sathutu venavaa.');
  console.log('Output:', result);
  
  expect(result).toMatch(/[\u0D80-\u0DFF]/);
 
  expect(result).toBe('ක්‍රීඩා කිරීම මගේ සෞඛ්‍යයට හොඳයි. පාසලේ මිතුරන් එක්ක අපි පාපන්දු, golf, හෝ බාස්කට්බෝල් ක්‍රීඩා කරන්නෙමු. ක්‍රීඩා වලින් ශරීරය ශක්තිමත් වෙනවා, මනසත් සතුටු වෙනවා.');
});

    test('PASS-23: Translate  - ', async ({ page }) => {
      const result = await translateText(page, 'mee lovee siyalu sathvayoo nidhuk vethvaa, niiroogi vethvaa.');
      console.log('Input: mee lovee siyalu sathvayoo nidhuk vethvaa, niiroogi vethvaa.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මේ ලොවේ සියලු සත්වයෝ නිදුක් වෙත්වා, නීරෝගි වෙත්වා.');
    });

    test('PASS-24: Translate - ', async ({ page }) => {
      const result = await translateText(page, 'oyaata rasneyidha?');
      console.log('Input: oyaata rasneyidha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඔයාට රස්නෙයිද?');
    });

  });

  // ==================== NEGATIVE TEST CASES (10) ====================
 test('FAIL-01: Empty input field', async ({ page }) => {
      const result = await translateText(page, '');
      console.log('Input: (empty)');
      console.log('Output:', result);
      
      expect(result).toBe(''); // Should return empty
    });

 test('FAIL-02: Only whitespace', async ({ page }) => {
      const result = await translateText(page, '     ');
      console.log('Input: (whitespace only)');
      console.log('Output:', result);
      
      expect(result).toBe(''); // Should return empty
    });

    // 3. Special characters only
    test('FAIL-03: Special characters only', async ({ page }) => {
      const result = await translateText(page, '@#$%^&*()');
      console.log('Input: @#$%^&*()');
      console.log('Output:', result);
      
      expect(result).toBe('@#$%^&*()'); // Should return same, not Sinhala
    });

    // 4. Numbers only
    test('FAIL-04: Numbers only', async ({ page }) => {
      const result = await translateText(page, '1234567890');
      console.log('Input: 1234567890');
      console.log('Output:', result);
      
      expect(result).toBe('1234567890'); // Should return same numbers
    });

    // 5. Pure English (not Singlish)
    test('FAIL-05: Pure English text', async ({ page }) => {
      const result = await translateText(page, 'Hello world this is test');
      console.log('Input: Hello world this is test');
      console.log('Output:', result);
      
      expect(result).toBe('Hello world this is test'); // Should remain English
    });

    // 6. Mixed English + gibberish
    test('FAIL-06: Mixed English + nonsense', async ({ page }) => {
      const result = await translateText(page, 'mama going to xyz123 school');
      console.log('Input: mama going to xyz123 school');
      console.log('Output:', result);
      
      // 'mama' and 'school' might translate, 'xyz123' should remain
      expect(result).toContain('xyz123'); // Non-Singlish parts should stay
    });

    // 7. Singlish with special chars in middle
    test('FAIL-07: Singlish with embedded special chars', async ({ page }) => {
      const result = await translateText(page, 'mama@yanavaa$kohomadha%?');
      console.log('Input: mama@yanavaa$kohomadha%?');
      console.log('Output:', result);
      
      // Special chars should break the translation
      expect(result).not.toBe('මම@යනවා$කොහොමද%?'); // Won't translate properly
    });

    // 8. Extremely long Singlish
    test('FAIL-08: Very long Singlish text', async ({ page }) => {
      const input = 'mama yanavaa '.repeat(100); // 1300+ characters
      const result = await translateText(page, input);
      console.log('Input length:', input.length);
      console.log('Output length:', result.length);
      
      // System might truncate or handle poorly
      expect(result.length).toBeLessThanOrEqual(input.length);
    });

    // 9. Malformed Singlish (wrong spelling)
    test('FAIL-09: Incorrect Singlish spelling', async ({ page }) => {
      const result = await translateText(page, 'mamma yannavaa kohamadha'); // Wrong spellings
      console.log('Input: mamma yannavaa kohamadha');
      console.log('Output:', result);
      
      // Should produce incorrect or garbled Sinhala
      expect(result).not.toBe('මම යනවා කොහොමද'); // Won't be correct
    });

    // 10. Code/script as input
    test('FAIL-10: Code-like input', async ({ page }) => {
      const result = await translateText(page, 'var x = 10; mama yanavaa;');
      console.log('Input: var x = 10; mama yanavaa;');
      console.log('Output:', result);
      
      // Code parts should remain, Singlish parts might translate
      expect(result).toContain('var x = 10;'); // Code should stay
    });


  // ==================== SUMMARY TEST ====================
  test.describe('Test Suite Summary', () => {
    
    test('SUMMARY: Batch translation test - verify consistency', async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
      
      const testPhrases = [
        'mama hodhai',
        'oyaa apee gedhara enavadha?',
        'ee mokakdha?'
      ];
      
      let passCount = 0;
      
      for (const phrase of testPhrases) {
        const result = await translateText(page, phrase);
        if (result && result.match(/[\u0D80-\u0DFF]/)) {
          passCount++;
        }
        console.log(`${phrase} → ${result}`);
      }
      
      console.log(`\n✓ Batch test completed: ${passCount}/${testPhrases.length} translations successful`);
      expect(passCount).toBe(testPhrases.length);
    });
    
  });

});
