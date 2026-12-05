var active = false;
var editorMenuTable1; // جدول الزر الأول
var editorMenuTable2; // جدول الزر الثاني
var phoValue = 0; // متغير عالمي ومؤقت يبدأ من الصفر
var uip = 1;
var uiw = 0;
const winn1Sound = Vars.tree.loadSound("winn1");
const winn2Sound = Vars.tree.loadSound("winn2");
const winn3Sound = Vars.tree.loadSound("winn3");
const winn4Sound = Vars.tree.loadSound("winn4");

function playCoreDestroySequence(imageNames, intervalSeconds, sizePx, offsetX, offsetY) {
    if (!coreSequenceTable) return;
    if (!imageNames || imageNames.length === 0) return;

    const delayMs = Math.max(10, Math.round(intervalSeconds * 1000));
    const currentRunId = ++coreSequenceRunId;
    const xOffset = (typeof offsetX === "number") ? offsetX : 0;
    const yOffset = (typeof offsetY === "number") ? offsetY : 0;

    function renderStep(index) {
        if (currentRunId !== coreSequenceRunId) return;

        if (index >= imageNames.length) {
            hideCoreSequenceTable();
            return;
        }

        const imgName = imageNames[index];
        let region = Core.atlas.find(imgName);

        if ((!region || region === Core.atlas.find("error")) && imgName.endsWith(".png")) {
            region = Core.atlas.find(imgName.slice(0, -4));
        }

        coreSequenceTable.clearChildren();
        coreSequenceTable.visible = true;

        if (region && region !== Core.atlas.find("error")) {
            coreSequenceTable.center();
            let cell = coreSequenceTable.image(region).size(sizePx).center();
            cell.padLeft(xOffset);
            cell.padTop(yOffset);
        }
    }

    new java.lang.Thread(new java.lang.Runnable({
        run: function() {
            for (let i = 0; i < imageNames.length; i++) {
                if (currentRunId !== coreSequenceRunId) return;

                const stepIndex = i;
                Core.app.post(new java.lang.Runnable({
                    run: function() {
                        renderStep(stepIndex);
                    }
                }));

                try {
                    java.lang.Thread.sleep(delayMs);
                } catch (e) {
                    break;
                }
            }

            Core.app.post(new java.lang.Runnable({
                run: function() {
                    if (currentRunId === coreSequenceRunId) {
                        hideCoreSequenceTable();
                    }
                }
            }));
        }
    })).start();
}



Events.on(ClientLoadEvent, () => {
    let table = new Table(); // تم تعريف المتغير بشكل صحيح لتجنب انهيار اللعبة
    
  
        Vars.ui.menuGroup.fill(Cons(t => {           
            t.clear(); // تنظيف الطبقات القديمة 
            t.left().bottom(); // نقطة الصفر أسفل يسار
            
            let bPho4 = new Button(Styles.none);
            bPho4.button(new TextureRegionDrawable(Icon.info), () => { menuWelcome(); });
            bPho4.add("setting").padLeft(6); 
            t.add(bPho4).size(160, 50).padTop(-240).padLeft(50);
        }));
    
});


// دالة عرض النافذة الترحيبية / التعليمات بشكل مستقل
function menuWelcome() {
    const d = new BaseDialog("hello");
    
    
    d.cont.pane(p => {

            p.button("no photo", Icon.add, () => {
        	    if (uip == 0) { 
            uip = 1;
            }else{
            	uip = 0;
            }
            
        }).size(200, 80).pad(10).row();
        
                    p.button("winner mark", Icon.add, () => {
        	    if (uiw == 0) { 
            uiw = 1;
       
    	var randomNum = Math.floor(Math.random() * 4) + 1;
    
    if (randomNum == 1) {
    winn1Sound.play(2.0);
        
        } else if (randomNum == 2) {
        	    winn2Sound.play(2.0);
        
        } else if (randomNum == 3) {
      
      winn3Sound.play(2.0);
        } else {
        	
        winn4Sound.play(2.0);
        }
                
const chosenPhotos = getRandomDestroyPhotos();
playCoreDestroySequence(chosenPhotos,  0.06, 560, 0, 0);
            }else{
            	uiw = 0;
            }
            
        }).size(200, 80).pad(10).row();
    
        p.image(Core.atlas.find("cheetah-x-welcome_logo")).size(600, 600).pad(10).row();
        p.add("The mod will be ready soon. You just have to wait a little longer.").row();
        
                // زر لتنفيذ عملية رياضية (تغيير القيمة بشكل دائرى رياضياً باستخدام باقي القسمة)
        
        
        const studyTex = Core.atlas.find("cheetah-x-study");
        p.image(studyTex).size(600, 600).pad(10).row();
        p.add("How to collect gold.").row();
        
        const studyTex2 = Core.atlas.find("cheetah-x-study2");
        p.image(studyTex2).size(600, 600).pad(10).row();
        p.add("The way the game starts. py ram").row();
        
        const studyTexD = Core.atlas.find("cheetah-x-developer");
        p.image(studyTexD).size(600, 600).pad(10).row();
        p.add("just for developers").row();
        
        const studyTex3 = Core.atlas.find("cheetah-x-study3");
        p.image(studyTex3).size(600, 600).pad(10).row();
        
        // أزرار الروابط الخارجية
        p.button("keven 01", Icon.link, () => Core.app.openURI("https://fhgdhgvhggvfgg.github.io/Cpe-cheetah-/warehouse/")).size(160, 80).padTop(0).padLeft(-400).row();
        p.button("mindustry", Icon.link, () => Core.app.openURI("https://fhgdhgvhggvfgg.github.io/Cpe-cheetah-/cheetah-m/")).size(160, 80).padTop(-80).padLeft(350).row();
        p.add("come to our page for the latest news").row();
    }).size(1000, 600);
    
        d.buttons.button("gooo to game", () => {
        d.hide(); // إغلاق النافذة
        
        // إزالة القوائم القديمة من الشاشة
        try { 
            if (editorMenuTable1 != null) Vars.ui.hudGroup.removeChild(editorMenuTable1); 
        } catch(e) {}

        // إنشاء الجداول الجديدة وتحديثها بالقيمة الحالية
        let menus = createEditorMenus();
        editorMenuTable1 = menus.menu1;;
        
        if (!Vars.state.rules.editor) {
        	if (uip == 1) { 
            Vars.ui.hudGroup.addChild(editorMenuTable1);
            }
        }
        
        // ضبط إحداثيات الأزرار في مكانها الصحيح
        try { 
        	if (uip == 1) { 
            editorMenuTable1.setPosition(340, -330); 
            }
        } catch(e) {}
        
    }).size(300, 100);

    d.show();
}


// --- دالة إنشاء وتحديد إحداثيات الأزرار ---
function createEditorMenus() {
    
let menu1 = new Table();
menu1.setFillParent(true);
menu1.top().left();

menu1.table(Tex.pane, t => {
    let iconPho = new TextureRegionDrawable(Icon.add);
    
    if (uip == 1) {
        let bPho = new Button(Styles.none);
        bPho.button(iconPho, () => { phoValue = 0; });
        t.add(bPho).size(50, 50).padBottom(20);
        t.row();
        
        let bPho2 = new Button(Styles.none);
        bPho2.button(iconPho, () => { phoValue = 1; });
        t.add(bPho2).size(50, 50).padBottom(20);
        t.row();
        
        let bPho3 = new Button(Styles.none);
        bPho3.button(iconPho, () => { phoValue = 2; });
        t.add(bPho3).size(50, 50).padBottom(20);
        t.row();
        

    }
});

// إزالة شرط عدم الاهتمام بالأونلاين (!Vars.net.client) لكي يظهر الجدول حتى في اللعب الجماعي
menu1.visibility = () => {
    return Vars.ui.hudfrag.shown && 
           !Vars.ui.consolefrag.shown() && 
           !Vars.ui.minimapfrag.shown();
};

    // --- 2. الزر الثاني (زر وضع التحرير أو الإعدادات) ---
    let menu2 = new Table();
    menu2.bottom().left();
    
    menu2.table(Tex.pane, t => { 
    if (!Vars.state.isCampaign()) {   
    
        let bEdit = new Button(Styles.none);
        let iconEdit = new TextureRegionDrawable(Blocks.switchBlock.uiIcon);
        bEdit.button(iconEdit, () => {
        	

            if (Vars.net.client()) return;
            active = !active;
            Vars.state.rules.editor = active;
        });
        t.add(bEdit).size(50, 50);
    }    
    
    
        let bPhom = new Button(Styles.none);
        bPhom.button(new TextureRegionDrawable(Icon.play), () => {

    if (uiw == 1) {
    	var randomNum = Math.floor(Math.random() * 4) + 1;
    
    if (randomNum == 1) {
    winn1Sound.play(2.0);
        
        } else if (randomNum == 2) {
        	    winn2Sound.play(2.0);
        
        } else if (randomNum == 3) {
      
      winn3Sound.play(2.0);
        } else {
        	
        winn4Sound.play(2.0);
        }
const chosenPhotos = getRandomDestroyPhotos();
playCoreDestroySequence(chosenPhotos,  0.06, 290, 0, -740);

    }

     const mg = require("minigame");
    if (mg && typeof mg.openMenu === "function") {
        Time.run(1, () => mg.openMenu());
    }


});
        t.add(bPhom).size(80, 50); 
    
        let bPho4 = new Button(Styles.none);
        bPho4.button(new TextureRegionDrawable(Icon.info), () => { menuWelcome(); });
        t.add(bPho4).size(50, 50); 
    });

    menu2.visibility = () => {
        return Vars.ui.hudfrag.shown && 
               !Vars.ui.consolefrag.shown() && 
               !Vars.ui.minimapfrag.shown();
    };

    return { menu1: menu1, menu2: menu2 };
}


// --- استدعاء القوائم عند تحميل العالم وتحديد إحداثيات كل زر على حدة ---
Events.on(WorldLoadEvent, () => {
    active = false;
    
    // إزالة القوائم القديمة إن وجدت
    try { 
        if (editorMenuTable1 != null) Vars.ui.hudGroup.removeChild(editorMenuTable1); 
        if (editorMenuTable2 != null) Vars.ui.hudGroup.removeChild(editorMenuTable2); 
    } catch(e) {}

    // إنشاء الجداول الجديدة
    let menus = createEditorMenus();
    editorMenuTable1 = menus.menu1;
    editorMenuTable2 = menus.menu2;
    
    if (!Vars.state.rules.editor) {
    	if (uip == 1) { 
        Vars.ui.hudGroup.addChild(editorMenuTable1);
        }
        Vars.ui.hudGroup.addChild(editorMenuTable2);
    }
    
    // --- ضبط إحداثيات كل زر بشكل مستقل تماماً ---
    try { 
        // إحداثيات الزر الأول (مثال: x = 0, y = 230)
        if (uip == 1) { 
        editorMenuTable1.setPosition(340, -330); 
        }
        // إحداثيات الزر الثاني (مثال: x = 60, y = 230 بجانبه، أو أي إحداثيات أخرى تريدها)
        editorMenuTable2.setPosition(0, 230); 
    } catch(e) {}
});


Events.on(ClientLoadEvent, function() {
    var iconTable = new Table();
    iconTable.top().left();
    iconTable.setFillParent(true);
    iconTable.touchable = Touchable.disabled;
   
    iconTable.update(function() {
        iconTable.clearChildren();
        
        if (Vars.ui.hudfrag.shown){
           	
        if (Vars.ui != null && Vars.player != null && Vars.player.unit() != null) {
            var playerUnit = Vars.player.unit();
            let si = 200;
            let siy = 96;
            let left = 0;
            let top = 150;
                if (uip == 1) {
                	
            if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-keven")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
                if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-keven_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-keven_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-keven_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                                      iconTable.image(Core.atlas.find("cheetah-x-keven-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
                            
                  
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-jeff")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
                 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-jeff_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-jeff_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-jeff_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                      
                                      iconTable.image(Core.atlas.find("cheetah-x-demon-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-jamaica")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-jamaica_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-jamaica_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-jamaica_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                      
                                      iconTable.image(Core.atlas.find("cheetah-x-jamaica-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
                      
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-lora")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-lora_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-lora_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-lora_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                
                
                                      iconTable.image(Core.atlas.find("cheetah-x-par-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-bradar")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-bradar_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-bradar_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-bradar_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                
                                      iconTable.image(Core.atlas.find("cheetah-x-bradar-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-keven_u")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-keven_u_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-keven_u_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-keven_u_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                                      iconTable.image(Core.atlas.find("cheetah-x-keven_u-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-jeen")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-jeen_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-jeen_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-jeen_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                                      iconTable.image(Core.atlas.find("cheetah-x-jeen-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }else if (playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-lora_queen")) {
                
 if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-lora_queen_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-lora_queen_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-lora_queen_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                
                                      iconTable.image(Core.atlas.find("cheetah-x-para-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }else if(playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-asia")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
                if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-asia_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-asia_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-asia_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                                      iconTable.image(Core.atlas.find("cheetah-x-asia-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
                      
                      
            }else if(playerUnit.type != null && playerUnit.type.name.endsWith("cheetah-x-lisa")) {
                
                // استخدام نفس الأمر مباشرة داخل الجدول
                if (phoValue == 0)
                {
                iconTable.image(Core.atlas.find("cheetah-x-lisa_p"))
                        .size(si)
                      .padLeft(left)
                      .padTop(top);              
                } else if (phoValue == 1){
                iconTable.image(Core.atlas.find("cheetah-x-lisa_p2"))
                       .size(si)
                      .padLeft(left)
                      .padTop(top);               
                } else {
                	iconTable.image(Core.atlas.find("cheetah-x-lisa_p3"))
                      .size(si)
                      .padLeft(left)
                      .padTop(top);                
                }
                                      iconTable.image(Core.atlas.find("cheetah-x-Plisa-name"))
                      .size(si,siy)
                      .padLeft(left - 200)
                      .padTop(top + 245);
            }
            }
      
        }
        }
    });

    Core.scene.add(iconTable);
});

function getRandomDestroyPhotos() {
    let ran = Math.floor(Math.random() * 3);

    if (ran === 0) {
        return coreDestroyPhotos;
    } else if (ran === 1) {
        return coreDestroyPhotosA;
    } else {
        return coreDestroyPhotosB;
    }
}



// مصفوفة أسماء الصور في الأطلس (بدون .png عادةً، أو بالاسم المسجل في Core.atlas)
const coreDestroyPhotos = [
    "cheetah-x-winn1",
    "cheetah-x-winn2",
    "cheetah-x-winn3",
    "cheetah-x-winn4",
    "cheetah-x-winn5",
    "cheetah-x-winn6",
    "cheetah-x-winn7",
    "cheetah-x-winn8",
    "cheetah-x-winn9",
    "cheetah-x-winn9",
    "cheetah-x-winn10",
    "cheetah-x-winn10",
    "cheetah-x-winn11",
    "cheetah-x-winn9",
    "cheetah-x-winn9",
    "cheetah-x-winn10",
    "cheetah-x-winn10",
    "cheetah-x-winn11",
    "cheetah-x-winn11",
    "cheetah-x-winn11",
    "cheetah-x-winn11",
    "cheetah-x-winn11"
];

const coreDestroyPhotosA = [
    "cheetah-x-winnA1",
    "cheetah-x-winnA2",
    "cheetah-x-winnA3",
    "cheetah-x-winnA4",
    "cheetah-x-winnA5",
    "cheetah-x-winnA6",
    "cheetah-x-winnA7",
    "cheetah-x-winnA8",
    "cheetah-x-winnA9",
    "cheetah-x-winnA3",
    "cheetah-x-winnA4",
    "cheetah-x-winnA5",
    "cheetah-x-winnA6",
    "cheetah-x-winnA7",
    "cheetah-x-winnA8",
    "cheetah-x-winnA9",    
    "cheetah-x-winnA9",
    "cheetah-x-winnA9",
    "cheetah-x-winnA9",    
    "cheetah-x-winnA9",
    "cheetah-x-winnA9",    
    "cheetah-x-winnA9"
];

const coreDestroyPhotosB = [
    "cheetah-x-winnB1",
    "cheetah-x-winnB2",
    "cheetah-x-winnB3",
    "cheetah-x-winnB4",
    "cheetah-x-winnB5",
    "cheetah-x-winnB6",
    "cheetah-x-winnB7",
    "cheetah-x-winnB8",
    "cheetah-x-winnB9",
    "cheetah-x-winnB10",
    "cheetah-x-winnB11",
    "cheetah-x-winnB5",
    "cheetah-x-winnB6",
    "cheetah-x-winnB7",
    "cheetah-x-winnB8",
    "cheetah-x-winnB9",    
    "cheetah-x-winnB10",
    "cheetah-x-winnB11",
    "cheetah-x-winnB11",    
    "cheetah-x-winnB11",
    "cheetah-x-winnB11",    
    "cheetah-x-winnB11"
];

var coreSequenceTable = null;
var coreSequenceRunId = 0;

function hideCoreSequenceTable() {
    if (coreSequenceTable) {
        coreSequenceTable.clearChildren();
        coreSequenceTable.visible = false;
    }
}

Events.on(ClientLoadEvent, () => {
    coreSequenceTable = new Table();
    coreSequenceTable.center().setFillParent(true);
    coreSequenceTable.touchable = Touchable.disabled;
    coreSequenceTable.visible = false;
    Core.scene.add(coreSequenceTable);
});


Events.on(BlockDestroyEvent, event => {
    if (!event || !event.tile || !event.tile.build) return;

    const build = event.tile.build;
    const isCore = build instanceof CoreBlock.CoreBuild;
    if (!isCore) return;

    const playerTeam = (Vars.player && Vars.player.team()) ? Vars.player.team() : Team.sharded;
    if (build.team === playerTeam) return;

    if (uiw == 1) {
    	var randomNum = Math.floor(Math.random() * 4) + 1;
    
    if (randomNum == 1) {
    winn1Sound.play(2.0);
        
        } else if (randomNum == 2) {
        	    winn2Sound.play(2.0);
        
        } else if (randomNum == 3) {
      
      winn3Sound.play(2.0);
        } else {
        	
        winn4Sound.play(2.0);
        }
        const chosenPhotos = getRandomDestroyPhotos();
playCoreDestroySequence(chosenPhotos,  0.06, 560, 0, 0);
    }
});

Events.on(ClientLoadEvent, () => {
menuWelcome();
});





Events.on(SectorCaptureEvent, event => {
    if (uiw == 1) {
    	var randomNum = Math.floor(Math.random() * 4) + 1;
    
    if (randomNum == 1) {
    winn1Sound.play(2.0);
        
        } else if (randomNum == 2) {
        	    winn2Sound.play(2.0);
        
        } else if (randomNum == 3) {
      
      winn3Sound.play(2.0);
        } else {
        	
        winn4Sound.play(2.0);
        }
        const chosenPhotos = getRandomDestroyPhotos();
playCoreDestroySequence(chosenPhotos,  0.06, 560, 0, 0);
    }
});
