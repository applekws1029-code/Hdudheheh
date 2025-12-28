// Copyright 2021. DILE All rights reserved.
// 해당 라이브러리의 저작권은 DILE이 가지며 저작자의 허가 없이 수정 및 배포할 수 없습니다.

/*
라이브러리 메서드
// 라이브러리 정보 불러오는 메서드
SkillLibrary.LibraryInfo.name;
SkillLibrary.LibraryInfo.description;
SkillLibrary.LibraryInfo.version;
SkillLibrary.LibraryInfo.developer;
SkillLibrary.LibraryInfo.initialCreationDate;
SkillLibrary.LibraryInfo.lastModifiedDate;
SkillLibrary.LibraryInfo.copyright;

// 연산 관련 메서드
SkillLibrary.CalculateManager.TrigonometricFunction(width, height, length, rotateYaw, rotatePitch1, rotatePitch2);
SkillLibrary.CalculateManager.Circle(radius, rotate);
SkillLibrary.CalculateManager.Damage(ent, damage, trueDamage, defense, defensePercent, criticalProbability, criticalDamage, penetrationProbability, penetrateDamage, penetrateDamagePercent);
SkillLibrary.CalculateManager.Distance(x1, y1, z1, x2, y2, z2);
SkillLibrary.CalculateManager.GetComparePos(x1, y1, z1, x2, y2, z2);
SkillLibrary.CalculateManager.GetLookDegree(x1, y1, z1, x2, y2, z2);
SkillLibrary.CalculateManager.ArrayShuffle(array);
SkillLibrary.CalculateManager.DamageRange(array, x, y, z, victim, minRadius, maxRadius, minHeight, maxHeight, minYawDegree, maxYawDegree, rotateYaw, minPitchDegree, maxPitchDegree, rotatePitch);
SkillLibrary.CalculateManager.GetDoubleSneaking(ent);

// 파티클/이펙트 관련 메서드
SkillLibrary.EffectManager.Particle(particleName, x, y, z, width, height, length, rotateYaw, rotatePitch1, rotatePitch2, amount, rangeX, rangeY, rangeZ);
SkillLibrary.EffectManager.ShowParticleShape(particleString, x, y, z, width, height, length, rotateYaw, rotatePitch1, rotatePitch2, amount, sizeWidth, sizeHeight, sizeLength, gapWidth, gapHeight, gapLength, reverseAxis);
SkillLibrary.EffectManager.AreaOfDamage(ent, damage, damageType, event, array, x, y, z, minRadius, maxRadius, minHeight, maxHeight, minYawDegree, maxYawDegree, rotateYaw, minPitchDegree, maxPitchDegree, rotatePitch);
SkillLibrary.EffectManager.Damage(ent, damage, damageType);
SkillLibrary.EffectManager.SetPosition(ent, x, y, z, yaw, pitch, yawRotate, pitchRotate);
SkillLibrary.EffectManager.AddCooltime(cooltimeArray, value);
SkillLibrary.EffectManager.CooltimeSystem(cooltimeArray);
SkillLibrary.EffectManager.SetCooltime(cooltimeArray, value, number, cooltime);
SkillLibrary.EffectManager.GetCooltime(cooltimeArray, value, number);
SkillLibrary.EffectManager.ShowCooltime(ent, skillName, cooltime);
SkillLibrary.EffectManager.SetSilence(ent, time);
SkillLibrary.EffectManager.GetSilence(ent);
SkillLibrary.EffectManager.SilenceSystem();
SkillLibrary.EffectManager.SetInvincible(ent, time);
SkillLibrary.EffectManager.GetInvincible(ent);
SkillLibrary.EffectManager.InvincibleSystem();
SkillLibrary.EffectManager.Slow(ent, level, time);
SkillLibrary.EffectManager.Blind(ent, time);
SkillLibrary.EffectManager.Levitate(ent, level);

// 인터페이스 관련 메서드
SkillLibrary.UiManager.Center;
SkillLibrary.UiManager.Left;
SkillLibrary.UiManager.Right;
SkillLibrary.UiManager.Top;
SkillLibrary.UiManager.Bottom;
SkillLibrary.UiManager.Black;
SkillLibrary.UiManager.Blue;
SkillLibrary.UiManager.Cyan;
SkillLibrary.UiManager.Dkgray;
SkillLibrary.UiManager.Gray;
SkillLibrary.UiManager.Green;
SkillLibrary.UiManager.Ltgray;
SkillLibrary.UiManager.Magenta;
SkillLibrary.UiManager.Red;
SkillLibrary.UiManager.Transparent;
SkillLibrary.UiManager.White;
SkillLibrary.UiManager.Yellow;
SkillLibrary.UiManager.Animation_Activity;
SkillLibrary.UiManager.Animation_Dialog;
SkillLibrary.UiManager.Animation_InputMethod;
SkillLibrary.UiManager.Animation_Toast;
SkillLibrary.UiManager.Animation_Translucent;
SkillLibrary.UiManager.Ctx;
SkillLibrary.UiManager.Tellraw(name, message);
SkillLibrary.UiManager.Title(name, message);
SkillLibrary.UiManager.SubTitle(name, message);
SkillLibrary.UiManager.ActionBar(name, message);
SkillLibrary.UiManager.TextBar(frontText, backText, minValue, maxValue, length);
SkillLibrary.UiManager.Toast(message);
SkillLibrary.UiManager.Dip2px(dips);
SkillLibrary.UiManager.Ripple(widget, rippleColor, alpha, red, green, blue);
SkillLibrary.UiManager.SetDialog(dialog, layout, title, text, textSize, textGravity, textColor, buttonText1, buttonEvent1, buttonText2, buttonEvent2, buttonText3, buttonEvent3, showDialog);
SkillLibrary.UiManager.SetText(widget, text, textSize, textGravity, textColor);
SkillLibrary.UiManager.SetToggleButton(togglebutton, onText, offText, checked, onEvent, offEvent);
SkillLibrary.UiManager.SetCheckBox(checkBox, text, checked, onEvent, offEvent);
SkillLibrary.UiManager.SetSwitch(switchButton, text, checked, onEvent, offEvent);
SkillLibrary.UiManager.SetSeekBar(seekBar, widget, text, textSize, textGravity, textColor, max, progress, changeEvent);
SkillLibrary.UiManager.SetEditText(editText, text, hint);
SkillLibrary.UiManager.SetButton(button, text, textSize, textGravity, textColor, rippleColor, alpha, red, green, blue, clickEvent);
SkillLibrary.UiManager.SetButtonPopup(popup, layout, width, height, popupGravityX, popupGravityY);
SkillLibrary.UiManager.SetMenu(popup, layout, titleText, titleSize, titleGravity, titleColor, subtitleText, subtitleSize, subtitleGravity, subtitleColor, animation, menuFocusable, divisionX, divisionY, popupGravityX, popupGravityY, alpha, red, green, blue, movePosition);
SkillLibrary.UiManager.MovePosition(widget, popup);
SkillLibrary.UiManager.RemovePopup(popup);

// 서버/인터넷 관련 메서드
SkillLibrary.ServerManager.CheckInternet();
SkillLibrary.ServerManager.GetUrl(Url);
SkillLibrary.ServerManager.IsLogined();
SkillLibrary.ServerManager.Login(id, password, Url);
SkillLibrary.ServerManager.LogInDialog(Url);
SkillLibrary.ServerManager.LogOutDialog();

// 파일 관련 메서드
SkillLibrary.FileManager.Sdcard;
SkillLibrary.FileManager.AddFolder(path);
SkillLibrary.FileManager.Save(path, content);
SkillLibrary.FileManager.Read(path);
SkillLibrary.FileManager.Delete(path);
SkillLibrary.FileManager.GetFileList(path);
SkillLibrary.FileManager.Rename(path1, path2);
SkillLibrary.FileManager.Download(path, file, title, url, hide);

// 가상 체력/스탯 시스템 관련 메서드
SkillLibrary.VirtualStatSystem.개발중
*/

// 파티클 리소스팩 2.0으로 추가한 파티클
const P1_WHITE = "p1_white";
const P1_GRAY1 = "p1_gray1";
const P1_GRAY2 = "p1_gray2";
const P1_BLACK = "p1_black";
const P1_RED1 = "p1_red1";
const P1_RED2 = "p1_red2";
const P1_APRICOT = "p1_apricot";
const P1_ORANGE1 = "p1_orange1";
const P1_ORANGE2 = "p1_orange2";
const P1_BROWN1 = "p1_brown1";
const P1_BROWN2 = "p1_brown2";
const P1_GOLDENROD = "p1_goldenrod";
const P1_YELLOW1 = "p1_yellow1";
const P1_YELLOW2 = "p1_yellow2";
const P1_GREEN1 = "p1_green1";
const P1_GREEN2 = "p1_green2";
const P1_GREEN3 = "p1_green3";
const P1_SKYBLUE1 = "p1_skyblue1";
const P1_SKYBLUE2 = "p1_skyblue2";
const P1_TURQUOISE1 = "p1_turquoise1";
const P1_TURQUOISE2 = "p1_turquoise2";
const P1_TURQUOISE3 = "p1_turquoise3";
const P1_PERIWINKLE = "p1_periwinkle";
const P1_CADETBLUE = "p1_cadetblue";
const P1_BLUE1 = "p1_blue1";
const P1_BLUE2 = "p1_blue2";
const P1_BLUEVIOLET = "p1_blueviolet";
const P1_PURPLE1 = "p1_purple1";
const P1_PURPLE2 = "p1_purple2";
const P1_VIOLET1 = "p1_violet1";
const P1_VIOLET2 = "p1_violet2";
const P1_RHODAMINE1 = "p1_rhodamine1";
const P1_RHODAMINE2 = "p1_rhodamine2";
const P1_PINK1 = "p1_pink1";
const P1_PINK2 = "p1_pink2";
const P1_MINT = "p1_mint";

// 마인크래프트 1.14.1.5의 모든 파티클 
const ARROW_SPELL = "minecraft:arrow_spell_emitter";
const BALLOON_GAS = "minecraft:balloon_gas_particle";
const BASIC_CRIT = "minecraft:basic_crit_particle";
const BASIC_FLAME = "minecraft:basic_flame_particle";
const BASIC_PORTAL = "minecraft:basic_portal_particle";
const BASIC_SMOKE = "minecraft:basic_smoke_particle";
const CAMPFIRE_SMOKE = "minecraft:campfire_smoke_particle";
const CRITICAL_HIT = "minecraft:critical_hit_emitter";
const COLORED_FLAME = "minecraft:colored_flame_particle";
const DRAGON_BREATH_FIRE = "minecraft:dragon_breath_fire";
const DRAGON_BREATH_LINGERING = "minecraft:dragon_breath_lingering";
const DRAGON_BREATH_TRAIL = "minecraft:dragon_breath_trail";
const EXPLOSION = "minecraft:dragon_dying_explosion";
const EXPLOSION_EMITTER = "minecraft:dragon_death_explosion_emitter";
const ENCHANTING_TABLE = "minecraft:enchanting_table_particle";
const ENDROD = "minecraft:endrod";
const EGG_DESTROY = "minecraft:egg_destroy_emitter";
const EYEOFENDER_DEATH = "minecraft:eyeofender_death_explode_particle";
const FALLING_BORDER_DUST = "minecraft:falling_border_dust_particle";
const FALLING_DUST = "minecraft:falling_dust";
const FALLING_GRAVEL = "minecraft:falling_dust_gravel_particle";
const FALLING_RED_SAND = "minecraft:falling_dust_red_sand_particle";
const FALLING_SAND = "minecraft:falling_dust_sand_particle";
const FALLING_SCAFFOLDING = "minecraft:falling_dust_scaffolding_particle";
const FALLING_SNOW = "minecraft:falling_dust_top_snow_particle";
const HEART = "minecraft:heart_particle";
const HONEY_DRIP = "minecraft:honey_drip_particle";
const KNOCKBACK_ROAR = "minecraft:knockback_roar_particle";
const LAB_TABLE = "minecraft:lab_table_heatblock_dust_particle";
const LAVA_DRIP = "minecraft:lava_drip_particle";
const LAVA = "minecraft:lava_particle";
const MOBFLAME = "minecraft:mobflame_single";
const NOTE = "minecraft:note_particle";
const OBSIDIAN_GLOW_DUST = "minecraft:obsidian_glow_dust_particle";
const RAIN_SPLASH = "minecraft:rain_splash_particle";
const RISING_BORDER = "minecraft:rising_border_dust_particle";
const SPARKLER = "minecraft:sparkler_emitter";
const TOTEM = "minecraft:totem_particle";
const VILLAGER_HAPPY = "minecraft:villager_happy";
const VILLAGER_ANGRY = "minecraft:villager_angry";
const WATER_DRIP = "minecraft:water_drip_particle";
const WATER_SPLASH = "minecraft:water_splash_particle";
const WATER_WAKE = "minecraft:water_wake_particle";

// 스킬 제작에 자주 쓰이는 사운드
const WITHER_DEATH = "mob.wither.death";
const WITHER_SHOOT = "mob.wither.shoot";
const WITHER_SPAWN = "mob.wither.spawn";
const WITHER_AMBIENT = "mob.wither.ambient";
const WITHER_HURT = "mob.wither.hurt";
const WITHER_BREAK_BLOCK = "mob.wither.break_block";
const HORSE_SKELETON_DEATH = "mob.horse.skeleton.death";
const HORSE_ARMOR = "mob.horse.armor";
const DRAGON_GROWL = "mob.enderdragon.growl";
const DRAGON_HIT = "mob.enderdragon.hit";
const DRAGON_FLAP = "mob.enderdragon.flap";
const DRAGON_DEATH = "mob.enderdragon.death";
const BLAZE_BREATHE = "mob.blaze.breathe";
const BLAZE_HIT = "mob.blaze.hit";
const BLAZE_DEATH = "mob.blaze.death";
const BLAZE_SHOOT = "mob.blaze.shoot";
const GOLEM_HIT = "mob.irongolem.hit";
const GOLEM_DEATH = "mob.irongolem.death";
const ENDERMEN_PORTAL = "mob.endermen.portal";
const END_PORTAL_SPAWN = "block.end_portal.spawn";
const PORTAL_PORTAL = "portal.portal";
const PORTAL_TRAVEL = "portal.travel";
const WEATHER_RAIN = "ambient.weather.rain";
const WEATHER_THUNDER = "ambient.weather.thunder";
const WEATHER_LIGHTNING_IMPACT = "ambient.weather.lightning.impact";
const FIREWORK_BLAST = "firework.blast";
const FIREWORK_LARGE_BLAST = "firework.large_blast";
const FIREWORK_LAUNCH = "firework.launch";
const FIREWORK_TWINKLE = "firework.twinkle";
const RANDOM_GLASS = "random.glass";
const RANDOM_TOTEM = "random.totem";
const RANDOM_POTION_BREWED = "random.potion.brewed";
const RANDOM_FIZZ = "random.fizz";
const RANDOM_EXPLODE = "random.explode";
const RANDOM_BOW = "random.bow";
const RANDOM_BOWHIT = "random.bowhit";
const RANDOM_BREAK = "random.break";
const RANDOM_LEVELUP = "random.levelup";
const RANDOM_ORB = "random.orb";
const RANDOM_ANVIL_USE = "random.anvil_use";
const RANDOM_ANVIL_LAND = "random.anvil_land";
const RANDOM_SPLASH = "random.splash";
const RANDOM_SWIM = "random.swim";
const RANDOM_CLICK = "random.click";
const ARMOR_EQUIP = "armor.equip_diamond";
const PLAYER_HURT = "game.player.hurt";
const BELL_HIT = "block.bell.hit";
const BEACON_POWER = "beacon.power";

// 상수 선언
const criticalMassage = "§c치명타!";
const penetrateMessage = "§7방어력 관통!";
const ScriptManager = net.zhuoweizhang.mcpelauncher.ScriptManager;

// 변수 선언
let mobTypes = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 44, 45, 46, 47, 48, 49, 50, 52, 53, 54, 55, 56, 57, 58, 59, 63];
let leftPls = [];
let isLogined = false;
let silenceData;
let invincibleData;
let menu_particleShape = null;
let particleShape_Show = false;
let particleShape_setPos = 0;
let particleShape_pos = [];
let particleShape_amount = 1;
let particleShape_rotY = 0;
let particleShape_rotP = 0;
let particleShape_sizeW = 0.1;
let particleShape_sizeH = 0.1;
let particleShape_sizeL = 0.1;
let particleShape_gapW = 0.1;
let particleShape_gapH = 0.1;
let particleShape_gapL = 0.1;
let particleShape_gap = 0;
let particleShape_reverseAxisXZ = false;

// ###################################################### [ 기반 클래스 ]
const SkillLibrary = {
    // 라이브러리를 외부 스크립트에서 사용할 수 있게 해주는 함수
    ExportLibrary: function (string, library) {
        let script = net.zhuoweizhang.mcpelauncher.ScriptManager.scripts;
        let javaScript = org.mozilla.javascript.ScriptableObject;
        for (let n = 0; n < script.size(); n++) {
            let scope = script.get(n).scope;
            if (!javaScript.hasProperty(scope, string)) {
                javaScript.putProperty(scope, string, library);
            }
        }
    }
}

// ###################################################### [ 상속 클래스 - 라이브러리 정보 ]
SkillLibrary.LibraryInfo = {
    name: "Skill_Project_Support_Library",
    description: "Show Command List : /command list",
    version: "1.1.5",
    developer: "DILE",
    initialCreationDate: "2021. 5. 16.",
    lastModifiedDate: "2021. 7. 22.",
    copyright: "Copyright 2021. DILE All rights reserved."
}

// ###################################################### [ 상속 클래스 - 연산 ]
SkillLibrary.CalculateManager = {
    // 삼각함수
    TrigonometricFunction: function (width, height, length, rotateYaw, rotatePitch1, rotatePitch2) {
        let radian = Math.PI / 180;
        let sinX = - Math.sin((rotateYaw + 90) * radian);
        let sinZ = - Math.sin((rotateYaw + 0) * radian);
        let cosX = Math.cos((rotateYaw + 90) * radian);
        let cosZ = Math.cos((rotateYaw + 0) * radian);
        let sinY = Math.sin((rotatePitch1 + 90) * radian);
        let sinXZ = Math.sin((rotatePitch1 + 0) * radian);
        let cosY = Math.cos((rotatePitch1 + 90) * radian);
        let cosXZ = Math.cos((rotatePitch1 + 0) * radian);
        let sinY2 = Math.sin((rotatePitch2 + 90) * radian);
        let sinXZ2 = Math.sin((rotatePitch2 + 0) * radian);
        let cosY2 = Math.cos((rotatePitch2 + 90) * radian);
        let cosXZ2 = Math.cos((rotatePitch2 + 0) * radian);
        let tx = sinZ * (sinY * length + sinXZ * height) + sinX * (sinY2 * width + sinXZ2 * height);
        let ty = cosY * length + cosXZ * cosXZ2 * height + cosY2 * width;
        let tz = cosZ * (sinY * length + sinXZ * height) + cosX * (sinY2 * width + sinXZ2 * height);
        return [tx, ty, tz];
    },
    // 원 
    Circle: function (radius, rotate) {
        let sin = Math.sin((rotate) / 180 * Math.PI) * radius;
        let cos = Math.cos((rotate) / 180 * Math.PI) * radius;
        return [sin, cos];
    },
    // 치명타, 방어력 등을 포함한 피해량 연산
    Damage: function (ent, damage, trueDamage, defense, defensePercent, criticalProbability, criticalDamage, penetrationProbability, penetrateDamage, penetrateDamagePercent) {
        let dmg = 0;
        let crit = Math.random() * 100;
        let critDmg = 1;
        let pnt = Math.random() * 100;
        let pntDmg = 0;
        let def = defense + damage * defensePercent / 100;
        let defe = 0;
        if (crit <= criticalProbability) {
            critDmg = criticalDamage / 100;
            SkillLibrary.UiManager.Ui.Tellraw(Entity.getNameTag(ent), criticalMassage);
        }
        else if (crit > criticalProbability) {
            critDmg = 1;
        }
        if (pnt <= penetrationProbability) {
            pntDmg = penetrateDamage + def * penetrateDamagePercent / 100;
            SkillLibrary.UiManager.Ui.Tellraw(Entity.getNameTag(ent), penetrateMessage);
        }
        else if (pnt > penetrationProbability) {
            pntDmg = 0;
        }
        if ((def - pntDmg) > damage) {
            defe = damage;
        }
        if ((def - pntDmg) <= damage && (def - pntDmg) >= 0) {
            defe = def - pntDmg;
        }
        if ((def - pntDmg) < 0) {
            defe = 0;
        }
        dmg = trueDamage + Math.round(critDmg * damage - defe);
        return dmg;
    },
    // 점과 점 사이 거리 구하기
    Distance: function (x1, y1, z1, x2, y2, z2) {
        return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2) + Math.pow(z1 - z2, 2));
    },
    // 점과 점의 거리를 비교하는 함수
    GetComparePos: function (x1, y1, z1, x2, y2, z2) {
        let minX = Math.min(x1, x2);
        let maxX = Math.max(x1, x2);
        let minY = Math.min(y1, y2);
        let maxY = Math.max(y1, y2);
        let minZ = Math.min(z1, z2);
        let maxZ = Math.max(z1, z2);
        return [[minX, minY, minZ], [maxX, maxY, maxZ]];
    },
    // 한 지점에서 특정한 지점을 바라보는 각도 연산 
    GetLookDegree: function (x1, y1, z1, x2, y2, z2) {
        let dx = -(x2 - x1);
        let dy = y2 - y1;
        let dz = z2 - z1;
        let dxz = SkillLibrary.CalculateManager.Distance(x1, 0, z1, x2, 0, z2);
        let df = Math.atan2(dx, dz) * 180 / Math.PI;
        let dh = - Math.atan2(dy, dxz) * 180 / Math.PI;
        return [df, dh];
    },
    // 배열 섞기
    ArrayShuffle: function (array) {
        for (let i = 0; i < array.length; i++) {
            let j = Math.floor(Math.random() * (i + 1));
            let x = array[i];
            array[i] = array[j];
            array[j] = x;
        }
        return array;
    },
    // 피해 범위 연산
    DamageRange: function (array, x, y, z, victim, minRadius, maxRadius, minHeight, maxHeight, minYawDegree, maxYawDegree, rotateYaw, minPitchDegree, maxPitchDegree, rotatePitch) {
        let vx = Entity.getX(victim), vy = Entity.getY(victim), vz = Entity.getZ(victim);
        let dxz = SkillLibrary.CalculateManager.Distance(x, 0, z, vx, 0, vz);
        let dy = SkillLibrary.CalculateManager.Distance(0, y, 0, 0, vy, 0);
        let dg = SkillLibrary.CalculateManager.GetLookDegree(x, y, z, vx, vy, vz);
        if (dy >= minHeight && dy <= maxHeight && dxz >= minRadius && dxz <= maxRadius && dg[0] >= (rotateYaw + minYawDegree) && dg[0] <= (rotateYaw + maxYawDegree) && dg[1] >= (rotatePitch + minPitchDegree) && dg[1] <= (rotatePitch + maxPitchDegree)) {
            if (array != null) {
                let checkDamaged = () => {
                    for (let c = 0; c < array.length; c++) {
                        if (array[c] != 0) {
                            if (array[c][0] == victim && array[c][1] == 1) {
                                return true;
                            }
                        }
                    }
                }
                if (!checkDamaged()) {
                    if (Entity.getHealth(victim) > 0) {
                        array.push([victim, 1]);
                        return true;
                    }
                }
                else {
                    return false;
                }
            }
            else {
                return true;
            }
        }
        else {
            return false;
        }
    },
    // 웅크리기 두 번 감지 연산
    GetDoubleSneaking: function (ent) {
        let sneakingData = new java.io.File(SkillLibrary.FileManager.Sdcard + "/games/com.mojang/minecraftWorlds/" + Level.getWorldDir() + "/doubleSneaking_Data");
        let playerPath = new java.io.File(sneakingData + "/" + Entity.getNameTag(ent) + ".txt");
        let save = SkillLibrary.FileManager.Save;
        if (!sneakingData.exists()) {
            SkillLibrary.FileManager.AddFolder(sneakingData);
        }
        if (sneakingData.exists()) {
            if (!playerPath.exists()) {
                save(playerPath, "0/0");
            }
        }
        let pd = SkillLibrary.FileManager.Read(playerPath).split("/");
        let s = Entity.isSneaking(ent);
        if (pd[1] > 0) {
            save(playerPath, pd[0] + "/" + (1 * pd[1] - 1));
        }
        if (pd[1] == 1) {
            save(playerPath, 0 + "/" + 0);
            return false;
        }
        if (pd[0] == 0 && pd[1] == 0 && s == true) {
            save(playerPath, 1 + "/" + 20);
            return false;
        }
        else if (pd[0] == 1 && pd[1] > 0 && s == false) {
            save(playerPath, 2 + "/" + pd[1]);
            return false;
        }
        else if (pd[0] == 2 && pd[1] > 0 && s == true) {
            save(playerPath, 0 + "/" + 1);
            return true;
        }
    }
}

// ###################################################### [ 상속 클래스 - 파티클, 효과 ]
SkillLibrary.EffectManager = {
    // 파티클 생성
    Particle: function (particleName, x, y, z, width, height, length, rotateYaw, rotatePitch1, rotatePitch2, amount, rangeX, rangeY, rangeZ) {
        for (let a = 0; a < amount; a++) {
            let tf = SkillLibrary.CalculateManager.TrigonometricFunction(width + Math.random() * rangeX - rangeX / 2, height + Math.random() * rangeY - rangeY / 2, length + Math.random() * rangeZ - rangeZ / 2, rotateYaw, rotatePitch1, rotatePitch2);
            if (Level.getTile(x + tf[0], y + tf[1], z + tf[2]) == 0) {
                Level.executeCommand("/particle " + particleName + " " + (x + tf[0]) + " " + (y + tf[1]) + " " + (z + tf[2]));
            }
        }
    },
    // 파티클 에디터로 생성한 파티클 생성
    ShowParticleShape: function (particleString, x, y, z, width, height, length, rotateYaw, rotatePitch1, rotatePitch2, amount, rangeX, rangeY, rangeZ, gapWidth, gapHeight, gapLength, reverseAxis) {
        try {
            let str = particleString.toString();
            let p = (ptype, a, sw, sh, sl, w, h, l, ry, rp) => {
                let axisW, axisL;
                if (!reverseAxis) {
                    axisW = w * gapWidth;
                    axisL = l * gapLength;
                }
                else {
                    axisW = l * gapLength;
                    axisL = w * gapWidth;
                }
                SkillLibrary.EffectManager.Particle(ptype, x, y, z, axisW + width, h * gapHeight + height, axisL + length, ry + rotateYaw, rp + rotatePitch1, rotatePitch2, a + amount, sw + rangeX, sh + rangeY, sl + rangeZ);
            }
            eval("" + str);
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 광역 피해
    AreaOfDamage: function (ent, damage, damageType, event, array, x, y, z, minRadius, maxRadius, minHeight, maxHeight, minYawDegree, maxYawDegree, rotateYaw, minPitchDegree, maxPitchDegree, rotatePitch) {
        let ents = Entity.getAll();
        for (let n in ents) {
            for (let m in mobTypes) {
                if (Entity.getEntityTypeId(ents[n]) == mobTypes[m]) {
                    let range = SkillLibrary.CalculateManager.DamageRange(array, x, y, z, ents[n], minRadius, maxRadius, minHeight, maxHeight, minYawDegree, maxYawDegree, rotateYaw, minPitchDegree, maxPitchDegree, rotatePitch);
                    if (range) {
                        let a = ent, v = ents[n];
                        if (ents[n] != ent) {
                            if (damage != 0) {
                                if (SkillLibrary.EffectManager.GetInvincible(ents[n]) == 0)
                                {
                                    SkillLibrary.EffectManager.Damage(ents[n], damage, damageType);
                                }
                            }
                        }
                        eval(event);
                    }
                }
            }
        }
    },
    // 피해 입히기
    Damage: function (ent, damage, damageType) {
        switch (damageType) {
            case 0:
                // source
                break;
            default:
                Entity.setHealth(ent, Entity.getHealth(ent) - damage + 1);
                break;
        }
        Entity.addEffect(ent, MobEffect.wither, 10, 3, false, false);
    },
    // 특정 엔티티의 좌표 설정
    SetPosition: function (ent, x, y, z, yaw, pitch, yawRotate, pitchRotate) {
        if (Entity.getEntityTypeId(ent) == 63) {
            Level.executeCommand("/gamerule sendcommandfeedback false");
            Level.executeCommand("/tp " + Entity.getNameTag(ent) + " " + x + " " + y + " " + z + " " + (yaw * Entity.getYaw(ent) + yawRotate) + " " + (pitch * Entity.getPitch(ent) + pitchRotate) + "");
        }
        else if (Entity.getEntityTypeId(ent) != 63) {
            Entity.setPosition(ent, x, y, z);
            Entity.setRot(ent, yaw * Entity.getYaw(ent) + yawRotate, pitch * Entity.getPitch(ent) + pitchRotate);
        }
    },
    // 쿨타임 선언
    AddCooltime: function (cooltimeArray, value) {
        cooltimeArray.push([value, 0, 0, 0, 0, 0]);
    },
    // 쿨타임 동작
    CooltimeSystem: function (cooltimeArray) {
        for (let ct = 0; ct < cooltimeArray.length; ct++) {
            for (let n = 1; n < cooltimeArray[ct].length; n++) {
                if (cooltimeArray[ct][n] > 0) {
                    cooltimeArray[ct][n]--;
                }
            }
        }
    },
    // 쿨타임 설정
    SetCooltime: function (cooltimeArray, value, number, cooltime) {
        for (let ct = 0; ct < cooltimeArray.length; ct++) {
            if (cooltimeArray[ct][0] == value) {
                if (number == null) {
                    for (let n = 1; n < cooltimeArray[ct].length; n++) {
                        cooltimeArray[ct][n] = cooltime;
                    }
                }
                if (number != null) {
                    cooltimeArray[ct][number] = 20 * cooltime;
                }
            }
        }
    },
    // 쿨타임 불러오기
    GetCooltime: function (cooltimeArray, value, number) {
        for (let ct = 0; ct < cooltimeArray.length; ct++) {
            if (cooltimeArray[ct][0] == value) {
                return parseInt(cooltimeArray[ct][number] / 20);
            }
        }
    },
    // 채팅창에 쿨타임 띄우기
    ShowCooltime: function (ent, skillName, cooltime) {
        if (cooltime > 0) {
            SkillLibrary.UiManager.Tellraw(Entity.getNameTag(ent), "§l[§r" + skillName + "§r§l]§r §7남은 재사용 대기 시간 : §f" + cooltime + "초");
        }
    },
    // 침묵 부여
    SetSilence: function (ent, time) {
        if (Entity.getNameTag(ent) != null) {
            let playerPath = new java.io.File(silenceData + "/" + Entity.getNameTag(ent) + ".txt");
            if (!silenceData.exists()) {
                SkillLibrary.FileManager.AddFolder(silenceData);
            }
            if (silenceData.exists()) {
                SkillLibrary.FileManager.Save(playerPath, time);
            }
        }
    },
    // 침묵 감지
    GetSilence: function (ent) {
        if (Entity.getNameTag(ent) != null) {
            let playerPath = new java.io.File(silenceData + "/" + Entity.getNameTag(ent) + ".txt");
            if (!playerPath.exists()) {
                SkillLibrary.EffectManager.SetSilence(ent, 0);
            }
            return SkillLibrary.FileManager.Read(playerPath);
        }
    },
    // 침묵 동작
    SilenceSystem: function () {
        if (silenceData.exists()) {
            let playerPath = SkillLibrary.FileManager.GetFileList(silenceData);
            for (let p = 0; p < playerPath.length; p++) {
                let t = 1 * SkillLibrary.FileManager.Read(silenceData + "/" + playerPath[p]);
                if (t > 0) {
                    SkillLibrary.FileManager.Save(silenceData + "/" + playerPath[p], t - 1);
                }
            }
        }
    },
    // 무적 부여
    SetInvincible: function (ent, time) {
        if (Entity.getNameTag(ent) != null) {
            let playerPath = new java.io.File(invincibleData + "/" + Entity.getNameTag(ent) + ".txt");
            if (!invincibleData.exists()) {
                SkillLibrary.FileManager.AddFolder(invincibleData);
            }
            if (invincibleData.exists()) {
                SkillLibrary.FileManager.Save(playerPath, time);
            }
        }
    },
    // 무적 감지
    GetInvincible: function (ent) {
        if (Entity.getNameTag(ent) != null) {
            let playerPath = new java.io.File(invincibleData + "/" + Entity.getNameTag(ent) + ".txt");
            if (!playerPath.exists()) {
                SkillLibrary.EffectManager.SetSilence(ent, 0);
            }
            return SkillLibrary.FileManager.Read(playerPath);
        }
    },
    // 무적 동작
    InvincibleSystem: function () {
        if (invincibleData.exists()) {
            let playerPath = SkillLibrary.FileManager.GetFileList(invincibleData);
            for (let p = 0; p < playerPath.length; p++) {
                let t = 1 * SkillLibrary.FileManager.Read(invincibleData + "/" + playerPath[p]);
                if (t > 0) {
                    SkillLibrary.FileManager.Save(invincibleData + "/" + playerPath[p], t - 1);
                }
            }
        }
    },
    // 둔화
    Slow : function(ent, level, time) {
        Entity.addEffect(ent, MobEffect.movementSlowdown, time * 20, level - 1, false, false);
    },
    // 실명
    Blind : function(ent, time) {
        Entity.addEffect(ent, MobEffect.blindness, time * 20, 1, false, true);
    },
    // 공중으로 띄우기
    Levitate : function(ent, level) {
        Entity.addEffect(ent, MobEffect.blindness, 10, level, false, false);
    },
}

// ###################################################### [ 상속 클래스 - UI ]
SkillLibrary.UiManager = {
    // ui 위치 관련
    Center: android.view.Gravity.CENTER,
    Left: android.view.Gravity.LEFT,
    Right: android.view.Gravity.RIGHT,
    Top: android.view.Gravity.TOP,
    Bottom: android.view.Gravity.BOTTOM,
    // ui 색상 관련
    Black: android.graphics.Color.BLACK,
    Blue: android.graphics.Color.BLUE,
    Cyan: android.graphics.Color.CYAN,
    Dkgray: android.graphics.Color.DKGRAY,
    Gray: android.graphics.Color.GRAY,
    Green: android.graphics.Color.GREEN,
    Ltgray: android.graphics.Color.LTGRAY,
    Magenta: android.graphics.Color.MAGENTA,
    Red: android.graphics.Color.RED,
    Transparent: android.graphics.Color.TRANSPARENT,
    White: android.graphics.Color.WHITE,
    Yellow: android.graphics.Color.YELLOW,
    // 애니메이션 관련
    Animation_Activity: android.R.style.Animation_Activity,
    Animation_Dialog: android.R.style.Animation_Dialog,
    Animation_InputMethod: android.R.style.Animation_InputMethod,
    Animation_Toast: android.R.style.Animation_Toast,
    Animation_Translucent: android.R.style.Animation_Translucent,
    // 컨텍스
    Ctx: com.mojang.minecraftpe.MainActivity.currentMainActivity.get(),
    // 채팅창에 출력
    Tellraw: function (name, message) {
        Level.executeCommand('/tellraw ' + name + ' {"rawtext":[{"text":"' + message + '"}]}');
    },
    // 화면에 title 메세지 출력
    Title: function (name, message) {
        Level.executeCommand("/title " + name + " title " + message + "");
    },
    // 화면에 sub title 메세지 출력
    SubTitle: function (name, message) {
        Level.executeCommand("/title " + name + " subtitle " + message + "");
    },
    // 화면에 action bar 출력
    ActionBar: function (name, message) {
        Level.executeCommand("/title " + name + " actionbar " + message + "");
    },
    // 값을 텍스트 바의 형태로 리턴
    TextBar: function (frontText, backText, minValue, maxValue, length) {
        let c = 0;
        let textBar = "";
        while (c < length) {
            if (c == 0) {
                textBar = "";
            }
            if (c < Math.round(minValue / maxValue * length)) {
                textBar += (frontText + "§r");
            }
            if (c >= Math.round(minValue / maxValue * length)) {
                textBar += (backText + "§r");
            }
            c++;
        }
        return textBar;
    },
    // 화면에 토스트 메세지 출력
    Toast: function (message) {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                let toast = android.widget.Toast.makeText(SkillLibrary.UiManager.Ctx, message, android.widget.Toast.LENGTH_LONG);
                toast.show();
            }
        }));
    },
    // 버튼 크기 관련
    Dip2px: function (dips) {
        return Math.ceil(dips * SkillLibrary.UiManager.Ctx.getResources().getDisplayMetrics().density);
    },
    // 리플 관련
    Ripple: function (widget, rippleColor, alpha, red, green, blue) {
        let ripple = new android.graphics.drawable.RippleDrawable(android.content.res.ColorStateList.valueOf(rippleColor), new android.graphics.drawable.ColorDrawable(android.graphics.Color.argb(alpha, red, green, blue)), null);
        widget.setBackgroundDrawable(ripple);
    },
    // 다이얼로그 설정
    SetDialog: function (dialog, layout, title, text, textSize, textGravity, textColor, buttonText1, buttonEvent1, buttonText2, buttonEvent2, buttonText3, buttonEvent3, showDialog) {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    layout.setOrientation(1);
                    let scroll = new android.widget.ScrollView(SkillLibrary.UiManager.Ctx);
                    scroll.addView(layout);
                    let pad = SkillLibrary.UiManager.Dip2px(10);
                    layout.setPadding(pad, pad, pad, pad);
                    let Text = new android.widget.TextView(SkillLibrary.UiManager.Ctx);
                    SkillLibrary.UiManager.SetText(Text, text, textSize, textGravity, textColor);
                    layout.addView(Text);
                    dialog.setView(scroll);
                    dialog.setTitle(title);
                    if (buttonText1 != null) {
                        dialog.setNeutralButton(buttonText1, new android.content.DialogInterface.OnClickListener({
                            onClick: function (v) {
                                try {
                                    eval("" + buttonEvent1);
                                }
                                catch (e) {
                                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                                }
                            }
                        }));
                    }
                    if (buttonText2 != null) {
                        dialog.setNegativeButton(buttonText2, new android.content.DialogInterface.OnClickListener({
                            onClick: function (v) {
                                try {
                                    eval("" + buttonEvent2);
                                }
                                catch (e) {
                                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                                }
                            }
                        }));
                    }
                    if (buttonText3 != null) {
                        dialog.setPositiveButton(buttonText3, new android.content.DialogInterface.OnClickListener({
                            onClick: function (v) {
                                try {
                                    eval("" + buttonEvent3);
                                }
                                catch (e) {
                                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                                }
                            }
                        }));
                    }
                    if (showDialog) {
                        dialog.show();
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    },
    // 텍스트 설정
    SetText: function (widget, text, textSize, textGravity, textColor) {
        widget.setText(text);
        if (textSize != null) {
            widget.setTextSize(textSize);
        }
        else {
            widget.setTextSize(15);
        }
        if (textGravity != null) {
            widget.setGravity(textGravity);
        }
        else {
            widget.setGravity(SkillLibrary.UiManager.Center);
        }
        if (textColor != null) {
            widget.setTextColor(textColor);
        }
        else {
            widget.setTextColor(SkillLibrary.UiManager.Dkgray);
        }
    },
    // 토글버튼 설정
    SetToggleButton: function (togglebutton, onText, offText, checked, onEvent, offEvent) {
        togglebutton.setTextOn("" + onText);
        togglebutton.setTextOff("" + offText);
        togglebutton.setChecked(checked);
        togglebutton.setOnCheckedChangeListener(new android.widget.CompoundButton.OnCheckedChangeListener({
            onCheckedChanged: function (toggle, isChecked) {
                try {
                    if (isChecked) {
                        eval("" + onEvent);
                    }
                    else {
                        eval("" + offEvent);
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    },
    // 체크박스 설정
    SetCheckBox: function (checkBox, text, checked, onEvent, offEvent) {
        checkBox.setText("" + text);
        checkBox.setChecked(checked);
        checkBox.setOnCheckedChangeListener(new android.widget.CompoundButton.OnCheckedChangeListener({
            onCheckedChanged: function (check, isChecked) {
                try {
                    if (isChecked) {
                        eval("" + onEvent);
                    }
                    else {
                        eval("" + offEvent);
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    },
    // 스위치 설정
    SetSwitch: function (switchButton, text, checked, onEvent, offEvent) {
        switchButton.setText("" + text);
        switchButton.setChecked(checked);
        switchButton.setOnCheckedChangeListener(new android.widget.CompoundButton.OnCheckedChangeListener({
            onCheckedChanged: function (swit, isChecked) {
                try {
                    if (isChecked) {
                        eval("" + onEvent);
                    }
                    else {
                        eval("" + offEvent);
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    },
    // 시크바 설정
    SetSeekBar: function (seekBar, widget, text, textSize, textGravity, textColor, max, progress, gap, changeEvent) {
        SkillLibrary.UiManager.SetText(widget, text + progress, textSize, textGravity, textColor);
        seekBar.setMax(max);
        seekBar.setProgress(progress);
        if (changeEvent != null) {
            seekBar.setOnSeekBarChangeListener(new android.widget.SeekBar.OnSeekBarChangeListener({
                onProgressChanged: function (seek) {
                    try {
                        eval("" + changeEvent);
                        widget.setText(text + seekBar.getProgress() / gap);
                    }
                    catch (e) {
                        SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                    }
                }
            }));
        }
    },
    // 에딧 텍스트 설정
    SetEditText: function (editText, text, hint) {
        editText.setText("" + text);
        editText.setHint("" + hint);
    },
    // 버튼 설정
    SetButton: function (button, text, textSize, textGravity, textColor, rippleColor, alpha, red, green, blue, clickEvent) {
        SkillLibrary.UiManager.SetText(button, text, textSize, textGravity, textColor);
        let mar = SkillLibrary.UiManager.Dip2px(2);
        let margin = new android.view.ViewGroup.MarginLayoutParams(-1, -2);
        margin.setMargins(mar, mar, mar, mar);
        button.setLayoutParams(new android.widget.LinearLayout.LayoutParams(margin));
        SkillLibrary.UiManager.Ripple(button, rippleColor, alpha, red, green, blue);
        if (clickEvent != null) {
            button.setOnClickListener(new android.view.View.OnClickListener({
                onClick: function (viewarg) {
                    try {
                        eval("" + clickEvent);
                    }
                    catch (e) {
                        SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                    }
                }
            }));
        }
    },
    // 버튼 팝업 설정
    SetButtonPopup: function (popup, layout, width, height, popupGravityX, popupGravityY) {
        popup.setContentView(layout);
        popup.setWidth(SkillLibrary.UiManager.Dip2px(width));
        popup.setHeight(SkillLibrary.UiManager.Dip2px(height));
        popup.setBackgroundDrawable(new
            android.graphics.drawable.ColorDrawable(SkillLibrary.UiManager.Transparent));
        popup.showAtLocation(SkillLibrary.UiManager.Ctx.getWindow().getDecorView(), SkillLibrary.UiManager.Bottom | SkillLibrary.UiManager.Right, popupGravityX, popupGravityY);
    },
    // 메뉴 설정
    SetMenu: function (popup, layout, titleText, titleSize, titleGravity, titleColor, subtitleText, subtitleSize, subtitleGravity, subtitleColor, animation, menuFocusable, divisionX, divisionY, popupGravityX, popupGravityY, alpha, red, green, blue, movePosition) {
        let totalLayout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
        totalLayout.setOrientation(1);
        let titleLayout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
        titleLayout.setOrientation(1);
        let Title = new android.widget.TextView(SkillLibrary.UiManager.Ctx);
        SkillLibrary.UiManager.SetText(Title, titleText, titleSize, titleGravity, titleColor);
        if (titleText != null) {
            titleLayout.addView(Title);
        }
        let SubTitle = new android.widget.TextView(SkillLibrary.UiManager.Ctx);
        SkillLibrary.UiManager.SetText(SubTitle, subtitleText, subtitleSize, subtitleGravity, subtitleColor);
        if (subtitleText != null) {
            titleLayout.addView(SubTitle);
        }
        layout.setOrientation(1);
        let pad = SkillLibrary.UiManager.Dip2px(5);
        layout.setPadding(pad, pad, pad, pad);
        let scroll = new android.widget.ScrollView(SkillLibrary.UiManager.Ctx);
        scroll.addView(layout);
        totalLayout.addView(titleLayout);
        totalLayout.addView(scroll);
        popup.setContentView(totalLayout);
        if (animation != null) {
            popup.setAnimationStyle(animation);
        }
        popup.setFocusable(menuFocusable);
        if (divisionX > 0) {
            popup.setWidth(SkillLibrary.UiManager.Ctx.getWindowManager().getDefaultDisplay().getWidth() / divisionX);
        }
        if (divisionY > 0) {
            popup.setHeight(SkillLibrary.UiManager.Ctx.getWindowManager().getDefaultDisplay().getHeight() / divisionY);
        }
        popup.setBackgroundDrawable(new android.graphics.drawable.ColorDrawable(android.graphics.Color.argb(alpha, red, green, blue)));
        popup.showAtLocation(SkillLibrary.UiManager.Ctx.getWindow().getDecorView(), SkillLibrary.UiManager.Bottom | SkillLibrary.UiManager.Right, popupGravityX, popupGravityY);
        if (movePosition) {
            SkillLibrary.UiManager.MovePosition(Title, popup);
        }
    },
    // 팝업 길게 눌러서 이동
    MovePosition: function (widget, popup) {
        let longTouchCheck = false;
        widget.setOnLongClickListener(new android.view.View.OnLongClickListener({
            onLongClick: function (v) {
                longTouchCheck = true;
                return true;
            }
        }));
        widget.setOnTouchListener(new android.view.View.OnTouchListener({
            onTouch: function (v, ev) {
                try {
                    if (longTouchCheck) {
                        switch (ev.action) {
                            case android.view.MotionEvent.ACTION_MOVE:
                                let sX = SkillLibrary.UiManager.Ctx.getWindowManager().getDefaultDisplay().getWidth();
                                let sY = SkillLibrary.UiManager.Ctx.getWindowManager().getDefaultDisplay().getHeight();
                                popup.update(sX - ev.getRawX(), sY - ev.getRawY(), popup.getWidth(), popup.getHeight());
                                break;
                            case android.view.MotionEvent.ACTION_UP:
                                longTouchCheck = false;
                                break;
                        }
                    }
                    return false;
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    },
    // 팝업 제거
    RemovePopup: function (popup) {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    if (popup != null) {
                        popup.dismiss();
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    }
}

// ###################################################### [ 상속 클래스 - 서버, 인터넷, 로그인 ]
SkillLibrary.ServerManager = {
    // 인터넷 연결 여부 체크
    CheckInternet: function () {
        try {
            let cm = SkillLibrary.UiManager.Ctx.getSystemService(android.content.Context.CONNECTIVITY_SERVICE);
            if (cm.getNetworkInfo(cm.TYPE_WIFI).isConnected()) {
                return true;
            }
            else if (cm.getNetworkInfo(cm.TYPE_MOBILE).isConnected()) {
                return true;
            }
            else {
                return false;
            }
        }
        catch (e) {
            return false;
        }
    },
    // url 읽기
    GetUrl: function (Url) {
        try {
            let str = new java.lang.StringBuilder();
            let url = new java.net.URL(Url);
            let con = url.openConnection();
            if (con != null) {
                con.setConnectTimeout(5000);
                con.setUseCaches(false);
                let isr = new java.io.InputStreamReader(con.getInputStream());
                let br = new java.io.BufferedReader(isr);
                while (true) {
                    let line = br.readLine();
                    if (line == null) {
                        break;
                    }
                    str.append(line + "\n");
                }
                br.close();
                con.disconnect();
            }
            return str.toString();
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 로그인 여부 감지
    IsLogined: function () {
        return isLogined;
    },
    // 로그인 연산
    Login: function (id, password, Url) {
        new java.lang.Thread({
            run: function () {
                try {
                    if (SkillLibrary.ServerManager.CheckInternet()) {
                        if (id == "" && password == "") {
                            SkillLibrary.ServerManager.LogInDialog(Url);
                            SkillLibrary.UiManager.Toast("아이디와 비밀번호를 입력해주세요.");
                        }
                        if (id == "" && password != "") {
                            SkillLibrary.ServerManager.LogInDialog(Url);
                            SkillLibrary.UiManager.Toast("아이디를 입력해주세요.");
                        }
                        if (id != "" && password == "") {
                            SkillLibrary.ServerManager.LogInDialog(Url);
                            SkillLibrary.UiManager.Toast("비밀번호를 입력해주세요.");
                        }
                        if (id != "" && password != "") {
                            SkillLibrary.UiManager.Toast("로그인 중입니다...");
                            let userdata1 = SkillLibrary.ServerManager.GetUrl(Url).toString().split("\n");
                            let checkId = false;
                            for (let u in userdata1) {
                                let userdata2 = userdata1[u].split("::");

                                if (userdata2[0] == id) {
                                    if (userdata2[1] == password) {
                                        isLogined = true;
                                        SkillLibrary.UiManager.Toast("로그인되었습니다.");
                                        break;
                                    }
                                    else if (userdata2[1] != password) {
                                        SkillLibrary.ServerManager.LogInDialog(Url);
                                        SkillLibrary.UiManager.Toast("아이디와 비밀번호가 일치하지 않습니다.");
                                        break;
                                    }
                                }
                                else {
                                    checkId = true;
                                }
                            }
                            if (!isLogined && checkId) {
                                SkillLibrary.ServerManager.LogInDialog(Url);
                                SkillLibrary.UiManager.Toast("존재하지 않는 아이디입니다.");

                            }
                        }
                        else {
                            SkillLibrary.UiManager.Toast("인터넷에 연결되어 있지 않아 로그인할 수 없습니다.");
                        }
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }).start();
    },
    // 로그인 다이얼로그
    LogInDialog: function (Url) {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    let dialog = new android.app.AlertDialog.Builder(SkillLibrary.UiManager.Ctx);
                    let layout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
                    SkillLibrary.UiManager.SetDialog(dialog, layout, "Log - In", "", null, null, null, null, null, null, null, "닫기", null, false);
                    let txtNames = [["Id", "", "아이디를 입력해주세요."], ["Password", "", "비밀번호를 입력해주세요."]];
                    let txts = [];
                    let editTxts = [];
                    for (let n in txtNames) {
                        if (txtNames[n][0] != null) {
                            txts[n] = new android.widget.TextView(SkillLibrary.UiManager.Ctx);
                            SkillLibrary.UiManager.SetText(txts[n], txtNames[n][0], 17, SkillLibrary.UiManager.Left, null);
                            layout.addView(txts[n]);
                        }
                        if (txtNames[n][2] != null) {
                            editTxts[n] = new android.widget.EditText(SkillLibrary.UiManager.Ctx);
                            SkillLibrary.UiManager.SetEditText(editTxts[n], txtNames[n][1], txtNames[n][2]);
                            layout.addView(editTxts[n]);
                        }
                    }
                    dialog.setNeutralButton("로그인", new android.content.DialogInterface.OnClickListener({
                        onClick: function (v) {
                            SkillLibrary.ServerManager.Login(editTxts[0].getText().toString(), editTxts[1].getText().toString(), Url);
                        }
                    }));
                    dialog.show();
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    },
    // 로그아웃 다이얼로그
    LogOutDialog: function () {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    let dialog = new android.app.AlertDialog.Builder(SkillLibrary.UiManager.Ctx);
                    let layout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
                    SkillLibrary.UiManager.SetDialog(dialog, layout, "Log - Out", "로그아웃하시겠습니까?", null, null, null, "로그아웃", "isLogined = false; SkillLibrary.UiManager.Toast('로그아웃되었습니다.');", null, null, "닫기", null, true);
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    }
}

// ###################################################### [ 상속 클래스 - 파일 관리 ]
SkillLibrary.FileManager = {
    // sd 카드 읽기
    Sdcard: android.os.Environment.getExternalStorageDirectory().getAbsolutePath(),
    // 폴더 생성
    AddFolder: function (path) {
        try {
            let folder = new java.io.File(path);
            folder.mkdir();
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 파일 저장
    Save: function (path, content) {
        try {
            let file = new java.io.File(path);
            let fos = new java.io.FileOutputStream(file);
            let str = new java.lang.String(content);
            fos.write(str.getBytes());
            fos.close();
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 파일 읽기
    Read: function (path) {
        try {
            let file = new java.io.File(path);
            if (!file.exists()) {
                return "";
            }
            let fis = new java.io.FileInputStream(file);
            let isr = new java.io.InputStreamReader(fis);
            let br = new java.io.BufferedReader(isr);
            let str = br.readLine();
            let line = "";
            while ((line = br.readLine()) != null) {
                str += "\n" + line;
            }
            fis.close();
            isr.close();
            br.close();
            return str;
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 파일 제거
    Delete: function (path) {
        try {
            let file = new java.io.File(path);
            file.delete();
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 해당 경로에 있는 파일 목록 읽기
    GetFileList: function (path) {
        return new java.io.File(path).list().sort();
    },
    // 파일 이름 변경
    Rename: function (path1, path2) {
        try {
            let file1 = new java.io.File(path1);
            let file2 = new java.io.File(path2);
            file1.renameTo(file2);
        }
        catch (e) {
            SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
        }
    },
    // 파일 다운로드
    Download: function (path, file, title, url, hide) {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    if (SkillLibrary.ServerManager.CheckInternet()) {
                        let uri = new android.net.Uri.parse(url);
                        let dm = new android.app.DownloadManager.Request(uri);
                        dm.setTitle(title);
                        dm.setDescription("파일을 다운로드하는 중 입니다...");
                        dm.setDestinationInExternalPublicDir(path, file);
                        dm.setNotificationVisibility(hide);
                        SkillLibrary.UiManager.Ctx.getSystemService(android.content.Context.DOWNLOAD_SERVICE).enqueue(dm);
                        SkillLibrary.UiManager.Toast(SkillLibrary.FileManager + "/" + path + " 폴더에 " + file + "파일을 다운로드합니다...");
                    }
                    else {
                        SkillLibrary.UiManager.Toast("인터넷에 연결되어있지 않습니다.");
                    }
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast("파일 다운로드에 실패했습니다.\nerror : " + e + ", " + e.lineNumber);
                }
            }
        }));
    }
}

// ###################################################### [ 상속 클래스 - 가상 체력, 스탯 ]
SkillLibrary.VirtualStatSystem = {
    // 제작 예정
}

// ###################################################### [ 라이브러리 안에서 쓰일 함수들 ]
// 플레이어 감지
const playerAddedHandler = (player) => {
    let isLeft = false;
    if (leftPls[0] != null) {
        for (let n = 0; n < leftPls.length; n++) {
            if (leftPls[n] == player) {
                ScriptManager.callScriptMethod("entityAddedHook", [new java.lang.Long(player)]);
                ScriptManager.allplayers.add(new java.lang.Long(player));
                isLeft = true;
                SkillLibrary.UiManager.Toast("Player detected.\nNickname:" + Player.getName(player) + "\nClient Id:" + player); leftPls.splice(n, 1);
            }
        }
    }
    if (!isLeft) {
        let checkDouble = false;
        let ents = ScriptManager.allentities;
        for (let n = 0; n < ents.size(); n++) {
            if (ents.get(n) == player) {
                checkDouble = true;
                break;
            }
        }
        if (!checkDouble) {
            SkillLibrary.UiManager.Toast("Player detected.\nNickname:" + Player.getName(player) + "\nClient Id:" + player); ScriptManager.entityAddedCallback(new java.lang.Long(player));
        }
    }
}

// 버튼 생성 단축
const Editor_button = (lay, btn, txt) => {
    SkillLibrary.UiManager.SetButton(btn, txt, 12, null, SkillLibrary.UiManager.Dkgray, SkillLibrary.UiManager.Gray, 30, 1, 1, 1, null);
    lay.addView(btn);
}

// 시크바, (+)/(-)버튼 생성 단축
const Editor_seekBar = (lay, sb, st, txt, v, mv, g, event) => {
    SkillLibrary.UiManager.SetSeekBar(sb, st, txt, 15, SkillLibrary.UiManager.Left, SkillLibrary.UiManager.Dkgray, mv, v, g, event);
    lay.addView(st);
    lay.addView(sb);
    SkillLibrary.UiManager.SetText(st, txt + v / g, null, SkillLibrary.UiManager.Left, null);
    let btnlayout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
    btnlayout.setOrientation(0);
    btnlayout.setWeightSum(2);
    let leftLay = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
    leftLay.setOrientation(1);
    leftLay.setLayoutParams(new android.widget.LinearLayout.LayoutParams(-1, -2, 1));
    let rightLay = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
    rightLay.setOrientation(1);
    rightLay.setLayoutParams(new android.widget.LinearLayout.LayoutParams(-1, -2, 1));
    let bns = ["(+)", "(-)"];
    let btns = [];
    for (let n in bns) {
        btns[n] = new android.widget.Button(SkillLibrary.UiManager.Ctx);
    }
    Editor_button(leftLay, btns[0], bns[0]);
    Editor_button(rightLay, btns[1], bns[1]);
    let setP = (p) => {
        sb.setProgress(sb.getProgress() + p);
        st.setText(txt + sb.getProgress() / g);
    }
    btns[0].setOnClickListener(new android.view.View.OnClickListener({
        onClick: function (viewarg) {
            setP(1);
        }
    }));
    btns[1].setOnClickListener(new android.view.View.OnClickListener({
        onClick: function (viewarg) {
            setP(-1);
        }
    }));
    btnlayout.addView(leftLay);
    btnlayout.addView(rightLay);
    lay.addView(btnlayout);
}

// 파티클 색상 필터
const ParticleColorFilter = (x, y, z) => {
    let particleColor = "";
    let id = Level.getTile(x, y, z);
    let data = Level.getData(x, y, z);
    if (id == 35) {
        switch (data) {
            case 0: particleColor = "particleType1";
                break;
            case 1: particleColor = "particleType2";
                break;
            case 2: particleColor = "particleType3";
                break;
            case 3: particleColor = "particleType4";
                break;
            case 4: particleColor = "particleType5";
                break;
            case 5: particleColor = "particleType6";
                break;
            case 6: particleColor = "particleType7";
                break;
            case 7: particleColor = "particleType8";
                break;
            case 8: particleColor = "particleType9";
                break;
            case 9: particleColor = "particleType10";
                break;
            case 10: particleColor = "particleType11";
                break;
            case 11: particleColor = "particleType12";
                break;
            case 12: particleColor = "particleType13";
                break;
            case 13: particleColor = "particleType14";
                break;
            case 14: particleColor = "particleType15";
                break;
            case 15: particleColor = "particleType16";
                break;
        }
    }
    if (id == 236) {
        switch (data) {
            case 0: particleColor = "P1_WHITE";
                break;
            case 1: particleColor = "P1_ORANGE1";
                break;
            case 2: particleColor = "P1_RHODAMINE1";
                break;
            case 3: particleColor = "P1_SKYBLUE1";
                break;
            case 4: particleColor = "P1_YELLOW1";
                break;
            case 5: particleColor = "P1_GREEN1";
                break;
            case 6: particleColor = "P1_PINK1";
                break;
            case 7: particleColor = "P1_GRAY2";
                break;
            case 8: particleColor = "P1_GRAY1";
                break;
            case 9: particleColor = "P1_TURQUOISE2";
                break;
            case 10: particleColor = "P1_VIOLET1";
                break;
            case 11: particleColor = "P1_BLUE1";
                break;
            case 12: particleColor = "P1_BROWN1";
                break;
            case 13: particleColor = "P1_GREEN2";
                break;
            case 14: particleColor = "P1_RED1";
                break;
            case 15: particleColor = "P1_BLACK";
                break;
        }
    }
    if (id == 159) {
        switch (data) {
            case 0: particleColor = "P1_APRICOT";
                break;
            case 1: particleColor = "P1_ORANGE2";
                break;
            case 2: particleColor = "P1_RHODAMINE2";
                break;
            case 3: particleColor = "P1_PERIWINKLE";
                break;
            case 4: particleColor = "P1_YELLOW2";
                break;
            case 5: particleColor = "P1_GREEN2";
                break;
            case 6: particleColor = "P1_PINK2";
                break;
            case 7: particleColor = "P1_GRAY2";
                break;
            case 8: particleColor = "P1_GRAY1";
                break;
            case 9: particleColor = "P1_TURQUOISE3";
                break;
            case 10: particleColor = "P1_VIOLET2";
                break;
            case 11: particleColor = "P1_BLUEVIOLET";
                break;
            case 12: particleColor = "P1_BROWN2";
                break;
            case 13: particleColor = "P1_GREEN3";
                break;
            case 14: particleColor = "P1_RED2";
                break;
            case 15: particleColor = "P1_BLACK";
                break;
        }
    }
    return particleColor;
}

// 파티클 코드 작성
const AddParticleCode = (color, amount, sizeW, sizeH, sizeL, w, h, l, rotY, rotP) => {
    let str = "p(" + color + ", " + amount + ", " + sizeW + ", " + sizeH + ", " + sizeL + ", " + w + ", " + h + ", " + l + ", " + rotY + ", " + rotP + "); ";
    return str;
}

// 건축물 좌표 복사하여 파티클 코드로 생성
const CopyParticleShape = () => {
    let Src = "";
    let copy_pos = SkillLibrary.CalculateManager.GetComparePos(particleShape_pos[1][0], particleShape_pos[1][1], particleShape_pos[1][2], particleShape_pos[2][0], particleShape_pos[2][1], particleShape_pos[2][2]);
    let x1 = 1 * copy_pos[0][0];
    let y1 = 1 * copy_pos[0][1];
    let z1 = 1 * copy_pos[0][2];
    let x2 = 1 * copy_pos[1][0];
    let y2 = 1 * copy_pos[1][1];
    let z2 = 1 * copy_pos[1][2];
    let cx = 0, cy = 0, cz = 0;
    let pg = 1 + particleShape_gap;
    for (let xx = x1; xx <= x2; xx += pg) {
        for (let yy = y1; yy <= y2; yy += pg) {
            for (let zz = z1; zz <= z2; zz += pg) {
                cx = - (particleShape_pos[0][0] - xx);
                cy = - (particleShape_pos[0][1] - yy);
                cz = - (particleShape_pos[0][2] - zz);
                if (Level.getTile(xx, yy, zz) == 236 || Level.getTile(xx, yy, zz) == 159) {
                    if (particleShape_reverseAxisXZ) {
                        Src += AddParticleCode(ParticleColorFilter(xx, yy, zz), particleShape_amount, particleShape_sizeL, particleShape_sizeH, particleShape_sizeW, Math.floor(cz * particleShape_gapL * 100) / 100, Math.floor(cy * particleShape_gapH * 100) / 100, Math.floor(cx * particleShape_gapW * 100) / 100, particleShape_rotY, particleShape_rotP);
                    }
                    else {
                        Src += AddParticleCode(ParticleColorFilter(xx, yy, zz), particleShape_amount, particleShape_sizeW, particleShape_sizeH, particleShape_sizeL, Math.floor(cx * particleShape_gapW * 100) / 100, Math.floor(cy * particleShape_gapH * 100) / 100, Math.floor(cz * particleShape_gapL * 100) / 100, particleShape_rotY, particleShape_rotP);
                    }
                }
            }
        }
    }
    return Src;
}

// 생성한 파티클 코드 띄우기
const ShowParticleSrc = () => {
    if (particleShape_pos.length == 4) {
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    let dialog = new android.app.AlertDialog.Builder(SkillLibrary.UiManager.Ctx);
                    let layout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
                    SkillLibrary.UiManager.SetDialog(dialog, layout, "소스 보기", null, null, null, null, null, null, null, null, "닫기", null, false);
                    let edtxt = new android.widget.EditText(SkillLibrary.UiManager.Ctx);
                    let src = CopyParticleShape();
                    SkillLibrary.UiManager.SetEditText(edtxt, null, "저장된 소스가 없습니다.");
                    SkillLibrary.UiManager.SetText(edtxt, src, 12, SkillLibrary.UiManager.Left, null);
                    layout.addView(edtxt);
                    dialog.show();
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    }
    else {
        SkillLibrary.UiManager.Toast("저장된 파티클이 없습니다.");
    }
}

// 도움말 띄우기
const ShowParticleEditorHelp = () => {
    SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
        run: function () {
            try {
                let dialog = new android.app.AlertDialog.Builder(SkillLibrary.UiManager.Ctx);
                let layout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
                SkillLibrary.UiManager.SetDialog(dialog, layout, "도움말", "\n[사용법]\n1. 콘크리트와 (염색된)테라코타만 사용하여 건축물을 만듭니다.\n\n2. '지점 설정/파티클 생성' 버튼을 아래의 설명대로 눌러줍니다.\n•2 - 1. 한 번 누르면 파티클의 중심이 될 곳의 좌표 지정.\n•2 - 2. 두 번 누르면 범위 지정을 위한 지점 1 설정.\n•2 - 3. 세 번 누르면 범위 지정을 위한 지점 2 설정.\n•2 - 4. 네 번 누르면 자신이 있는 곳에 지점 1과 지점 2 안에 있는 블럭의 모양대로 파티클이 생성됩니다.\n\n*테라코타와 콘크리트만 인식합니다.\n*파티클은 메뉴가 열려있는 동안만 나타납니다.\n*지점 설정은 자신의 발 좌표를 기준으로 설정됩니다.\n\n[세부 설정]\n•초기화 : 세부 설정 초기화.\n•위치 수정 : 전체 파티클이 나타나는 위치 수정.\n•x축과 z축 반전 : 전체 파티클의 x축과 z축 방향을 반전시킴.\n•범위 당 개수 : 블럭 하나에 해당하는 파티클의 범위 안에 무작위로 몇개의 파티클이 나올지 설정.\n•회전(횡/종) : 전체 파티클을 해당 방향으로 회전.\n•파티클 범위(W/H/L) : 블럭 하나에 해당하는 파티클의 범위 설정.\n•파티클 크기(W/H/L) : 파티클과 파티클 사이의 간격을 설정.\n•파티클 간격 : 파티클과 파티클 사이의 간격 설정. (높게 설정할 수록 파티클의 개수가 줄어들고 선명도가 떨어짐.)\n\n[기타 기능]\n•'도움말'버튼을 누르면 도움말을 띄워줍니다.\n•'소스 보기'버튼을 누르면 전체 파티클 소스를 띄워줍니다.\n•메뉴의 제목을 길게눌러 메뉴의 위치를 이동시킬 수 있습니다.\n(메뉴를 닫았다 다시 열면 위치가 초기회됩니다.)\n", null, SkillLibrary.UiManager.Left, null, null, null, null, null, "닫기", null, false);
                dialog.show();
            }
            catch (e) {
                SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
            }
        }
    }));
}

// 파티클 생성/설정 UI 띄우기
const ParticleShapeUI = () => {
    if (menu_particleShape == null) {
        particleShape_Show = true;
        SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
            run: function () {
                try {
                    menu_particleShape = new android.widget.PopupWindow();
                    let layout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
                    SkillLibrary.UiManager.SetMenu(menu_particleShape, layout, "Particle Shape\n Editor", 15, null, null, " ", 10, null, null, SkillLibrary.UiManager.Animation_InputMethod, false, 6, 1.5, 0, 500, 100, 1, 1, 1, true);
                    let btnNames = ["도움말", "초기화", "지점 설정/파티클 생성", "위치 수정", "x축과 z축 반전", "소스 보기"];
                    let buttons = [];
                    for (let n in btnNames) {
                        buttons[n] = new android.widget.Button(SkillLibrary.UiManager.Ctx);
                        Editor_button(layout, buttons[n], btnNames[n]);
                    }
                    let seekBarNames = [["범위 당 개수: ", 20, particleShape_amount, 1], ["파티클 회전(횡): ", 360, particleShape_rotY, 1], ["파티클 회전(종): ", 360, particleShape_rotP, 1], ["파티클 범위(W): ", 200, particleShape_sizeW * 100, 100], ["파티클 범위(H): ", 200, particleShape_sizeH * 100, 100], ["파티클 범위(L): ", 200, particleShape_sizeL * 100, 100], ["파티클 크기(W): ", 200, particleShape_gapW * 100, 100], ["파티클 크기(H): ", 200, particleShape_gapH * 100, 100], ["파티클 크기(L): ", 200, particleShape_gapL * 100, 100], ["파티클 간격: ", 50, particleShape_gap * 10, 10]];
                    let txts = [];
                    let seekbars = [];
                    for (let n in seekBarNames) {
                        txts[n] = new android.widget.TextView(SkillLibrary.UiManager.Ctx);
                        seekbars[n] = new android.widget.SeekBar(SkillLibrary.UiManager.Ctx);
                        seekbars[n].setId(n);
                        txts[n].setId(n);
                        Editor_seekBar(layout, seekbars[n], txts[n], seekBarNames[n][0], seekBarNames[n][2], seekBarNames[n][1], seekBarNames[n][3], null);
                    }
                    let changeProgress = (n, v) => {
                        seekbars[n].setOnSeekBarChangeListener(new android.widget.SeekBar.OnSeekBarChangeListener({
                            onProgressChanged: function (seek) {
                                SkillLibrary.UiManager.SetText(txts[n], seekBarNames[n][0] + seekbars[n].getProgress() / seekBarNames[n][3], null, null, null);
                                eval(v + " = " + (seekbars[n].getProgress() / seekBarNames[n][3]) + ";");
                            }
                        }));
                    }
                    changeProgress(0, "particleShape_amount");
                    changeProgress(1, "particleShape_rotY");
                    changeProgress(2, "particleShape_rotP");
                    changeProgress(3, "particleShape_sizeW");
                    changeProgress(4, "particleShape_sizeH");
                    changeProgress(5, "particleShape_sizeL");
                    changeProgress(6, "particleShape_gapW");
                    changeProgress(7, "particleShape_gapH");
                    changeProgress(8, "particleShape_gapL");
                    changeProgress(9, "particleShape_gap");
                    let setPos = (n, msg) => {
                        particleShape_pos[n] = [];
                        particleShape_pos[n][0] = Math.floor(Entity.getX(getPlayerEnt()));
                        particleShape_pos[n][1] = Math.floor((Entity.getY(getPlayerEnt()) - 1));
                        particleShape_pos[n][2] = Math.floor(Entity.getZ(getPlayerEnt()));
                        clientMessage("[§8Editor§r] §7" + msg + " §f(" + particleShape_pos[n][0] + ", " + particleShape_pos[n][1] + ", " + particleShape_pos[n][2] + ")");
                    }
                    buttons[0].setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            ShowParticleEditorHelp();
                        }
                    }));
                    buttons[1].setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            particleShape_setPos = 0;
                            particleShape_pos = [];
                            particleShape_amount = 1;
                            particleShape_rotY = 0;
                            particleShape_rotP = 0;
                            particleShape_sizeW = 0.1;
                            particleShape_sizeH = 0.1;
                            particleShape_sizeL = 0.1;
                            particleShape_gapW = 0.1;
                            particleShape_gapH = 0.1;
                            particleShape_gapL = 0.1;
                            particleShape_gap = 0;
                            particleShape_reverseAxisXZ = false;
                            SkillLibrary.UiManager.RemovePopup(menu_particleShape);
                            menu_particleShape = null;
                            EditorLib.Ui.ParticleShape();
                            SkillLibrary.UiManager.Toast("초기화됐습니다.");
                        }
                    }));
                    buttons[2].setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            if (particleShape_setPos == 0) {
                                particleShape_setPos = 1;
                                setPos(0, "중심 좌표 설정");
                            }
                            else if (particleShape_setPos == 1) {
                                particleShape_setPos = 2;
                                setPos(1, "지점 1 설정");
                            }
                            else if (particleShape_setPos == 2) {
                                particleShape_setPos = 3;
                                setPos(2, "지점 2 설정");
                            }
                            else if (particleShape_setPos == 3) {
                                particleShape_setPos = 0;
                                setPos(3, "파티클이 생성될 지점 설정");
                            }
                        }
                    }));
                    buttons[3].setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            if (particleShape_pos.length == 4) {
                                setPos(3, "파티클이 생성될 지점 설정");
                            }
                            else {
                                SkillLibrary.UiManager.Toast("저장된 파티클이 없습니다.");
                            }
                        }
                    }));
                    buttons[4].setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            if (particleShape_reverseAxisXZ) {
                                clientMessage("[§8Editor§r] §7파티클의 X축과 Z축이 원래대로 돌아왔습니다.");
                                particleShape_reverseAxisXZ = false;
                            }
                            else {
                                clientMessage("[§8Editor§r] §7파티클의 X축과 Z축이 반전되었습니다.");
                                particleShape_reverseAxisXZ = true;
                            }
                        }
                    }));
                    buttons[5].setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            ShowParticleSrc();
                        }
                    }));
                    let closeBtn = new android.widget.Button(SkillLibrary.UiManager.Ctx);
                    Editor_button(layout, closeBtn, "닫기");
                    closeBtn.setOnClickListener(new android.view.View.OnClickListener({
                        onClick: function (viewarg) {
                            SkillLibrary.UiManager.RemovePopup(menu_particleShape);
                            menu_particleShape = null;
                            particleShape_Show = false;
                        }
                    }));
                }
                catch (e) {
                    SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
                }
            }
        }));
    }
}

// 텍스트 다이얼로그 띄우기
const TextDialog = (title, msg) => {
    SkillLibrary.UiManager.Ctx.runOnUiThread(new java.lang.Runnable({
        run: function () {
            try {
                let dialog = new android.app.AlertDialog.Builder(SkillLibrary.UiManager.Ctx);
                let layout = new android.widget.LinearLayout(SkillLibrary.UiManager.Ctx);
                SkillLibrary.UiManager.SetDialog(dialog, layout, title, msg, null, SkillLibrary.UiManager.Left, null, null, null, null, null, "닫기", null, false);
                dialog.show();
            }
            catch (e) {
                SkillLibrary.UiManager.Toast(e + ", " + e.lineNumber);
            }
        }
    }));
}

// ###################################################### [ 라이브러리 기능들 ]
// 맵 선택 감지시 실행
const selectLevelHook = () => {
    SkillLibrary.ExportLibrary("SkillLibrary", SkillLibrary);
}

// 맵 접속 감지시 실행
const newLevel = () => {
    silenceData = new java.io.File(SkillLibrary.FileManager.Sdcard + "/games/com.mojang/minecraftWorlds/" + Level.getWorldDir() + "/silence_data");
    invincibleData = new java.io.File(SkillLibrary.FileManager.Sdcard + "/games/com.mojang/minecraftWorlds/" + Level.getWorldDir() + "/invincible_data");
    new java.lang.Thread({
        run: function () {
            leftPls = [];
            java.lang.Thread.sleep(3000);
            let Cm = clientMessage;
            let LI = SkillLibrary.LibraryInfo;
            Cm("§※§7——————————————————————————————");
            Cm("§※§f(" + LI.developer + ") §a" + LI.name + " §b" + LI.version);
            Cm("§※§d" + LI.description);
            Cm("§※§d최초 작성일: " + LI.initialCreationDate);
            Cm("§※§d최종 수정일: " + LI.lastModifiedDate);
            Cm("§※§d" + LI.copyright);
            Cm("§※§7——————————————————————————————");
        }
    }).start();
}

// 명령어 입력 감지시 실행
const procCmd = (cmd) => {
    let Cmd = cmd.split(" ");
    let Cm = clientMessage;
    // 명령어 목록 띄우기
    if(Cmd[0] == "command" && Cmd[1] == "list") {
        let showcmd ="";
        let cmdlist = [
            "int부분에는 숫자를, bool부분에는 true(활성화)/false(비활성화)를 넣어주시면 됩니다.\n",
            "/command list : 모든 명령어 목록을 띄웁니다.",
            "/mob int1 int2 bool: AI가 bool상태이고, 체력이 int1인 골램 int2마리를 생성합니다.",
            "/editor particle : 파티클 에디터 UI를 띄웁니다."
        ];
        for(let n =0; n < cmdlist.length; n ++)
            showcmd += cmdlist[n] + "\n"
        TextDialog("명령어 목록", "\n" + showcmd);
    }

    // 골램 소환 명령어
    if(Cmd[0] == "mob") {
        let hp;
        let count;
        let ai;
        if(Cmd[1]) {
            hp = Cmd[1];
        }
        else {
            hp = 100;
        }
        if(Cmd[2]) {
            count = Cmd[2];
        }
        else {
            count = 1;
        }
        if(Cmd[3]) {
            ai = Cmd[3];
        }
        else {
            ai = true;
        }
        for(let n = 0; n < count; n++ )
        {
            let golem = Level.spawnMob(Entity.getX(getPlayerEnt()), Entity.getY(getPlayerEnt()),  Entity.getZ(getPlayerEnt()), 20);
            Entity.setMaxHealth(golem, hp);
            Entity.setHealth(golem, hp);
            Entity.setImmobile(golem, !ai);
        }
        Cm("§※" + count + " Golems Spawned. (HP:" + hp + " / AI: " + ai +")");
    }
    // 에디터 띄우기 관련 명령어
    if(Cmd[0] == "editor") {
        switch(Cmd[1]) {
            // 파티클 에디터 띄우기
            case "particle": 
                ParticleShapeUI();
            break;
        }
    }
}
 
// 블럭 터치 감지시 실행
const useItem = (x, y, z, i, b, s, id, bd) => {
    if (Player.isPlayer(Player.getEntity())) {
        playerAddedHandler(Player.getEntity());
    }
}

// 공격 감지시 실행
const attackHook = (a, v) => {
    if (Entity.getEntityTypeId(a) == 63) {
        playerAddedHandler(a);
    }
    if (Entity.getEntityTypeId(v) == 63) {
        playerAddedHandler(v);
    }
}

// 1틱마다 실행
const modTick = () => {
    let pls = ScriptManager.allplayers;
    for (let n = 0; n < pls.size(); n++) {
        if (!Player.isPlayer(pls.get(n))) {
            leftPls.push(pls.get(n));
            ScriptManager.callScriptMethod("entityRemovedHook", [new java.lang.Long(pls.get(n))]);
            ScriptManager.allplayers.remove(n);
        }
    }
    SkillLibrary.EffectManager.SilenceSystem();
    SkillLibrary.EffectManager.InvincibleSystem();
    if (particleShape_pos.length == 4) {
        if (particleShape_Show) {
            SkillLibrary.EffectManager.ShowParticleShape(CopyParticleShape(), particleShape_pos[3][0], particleShape_pos[3][1], particleShape_pos[3][2], 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, false);
        }
    }
}
