gdjs.Lobby_32ScreenCode = {};
gdjs.Lobby_32ScreenCode.localVariables = [];
gdjs.Lobby_32ScreenCode.idToCallbackMap = new Map();
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1_1final = [];

gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1_1final = [];

gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1_1final = [];

gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1_1final = [];

gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1_1final = [];

gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects5= [];
gdjs.Lobby_32ScreenCode.GDBackgroundObjects1= [];
gdjs.Lobby_32ScreenCode.GDBackgroundObjects2= [];
gdjs.Lobby_32ScreenCode.GDBackgroundObjects3= [];
gdjs.Lobby_32ScreenCode.GDBackgroundObjects4= [];
gdjs.Lobby_32ScreenCode.GDBackgroundObjects5= [];
gdjs.Lobby_32ScreenCode.GDTitleTextObjects1= [];
gdjs.Lobby_32ScreenCode.GDTitleTextObjects2= [];
gdjs.Lobby_32ScreenCode.GDTitleTextObjects3= [];
gdjs.Lobby_32ScreenCode.GDTitleTextObjects4= [];
gdjs.Lobby_32ScreenCode.GDTitleTextObjects5= [];
gdjs.Lobby_32ScreenCode.GDGemsTextObjects1= [];
gdjs.Lobby_32ScreenCode.GDGemsTextObjects2= [];
gdjs.Lobby_32ScreenCode.GDGemsTextObjects3= [];
gdjs.Lobby_32ScreenCode.GDGemsTextObjects4= [];
gdjs.Lobby_32ScreenCode.GDGemsTextObjects5= [];
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects1= [];
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2= [];
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3= [];
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects4= [];
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects5= [];
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects1= [];
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects2= [];
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects3= [];
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects4= [];
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects5= [];
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects1= [];
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects2= [];
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects3= [];
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects4= [];
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects5= [];
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects5= [];
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects5= [];
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects5= [];
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects5= [];
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects5= [];
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1= [];
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2= [];
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects3= [];
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects4= [];
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects5= [];


gdjs.Lobby_32ScreenCode.eventsList0 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Rookie Starter");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Playmaker");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(50);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(50);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 2);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Bench Scorer");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Sharpshooter");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(62);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(40);
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Energy Big");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Posterizer");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(45);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(65);
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3);
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3[i].getBehavior("Text").setText("You won: " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString() + " (Common) - " + runtimeScene.getGame().getVariables().getFromIndex(1).getAsString() + "!");
}
}
{runtimeScene.getGame().getVariables().getFromIndex(6).concatenateString(", " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString());
}
}

}

}

};gdjs.Lobby_32ScreenCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Streetball King");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Playmaker");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(68);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(68);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 2);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Sharpshooter Ray");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Sharpshooter");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(82);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(45);
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Lockdown Wing");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Lockdown");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(60);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(55);
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3);
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3[i].getBehavior("Text").setText("You won: " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString() + " (Rare) - " + runtimeScene.getGame().getVariables().getFromIndex(1).getAsString() + "!");
}
}
{runtimeScene.getGame().getVariables().getFromIndex(6).concatenateString(", " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString());
}
}

}

}

};gdjs.Lobby_32ScreenCode.eventsList2 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("MVP Maestro");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Clutch");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(86);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(75);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 2);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Posterizer Prime");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Posterizer");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(72);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(90);
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Three-Point Legend");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Sharpshooter");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(93);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(50);
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3);
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3[i].getBehavior("Text").setText("You won: " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString() + " (Epic) - " + runtimeScene.getGame().getVariables().getFromIndex(1).getAsString() + "!");
}
}
{runtimeScene.getGame().getVariables().getFromIndex(6).concatenateString(", " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString());
}
}

}

}

};gdjs.Lobby_32ScreenCode.eventsList3 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("The King");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Clutch");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(95);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(95);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).getAsNumber() == 2);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Air Superiority");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Posterizer");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(85);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(99);
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getGame().getVariables().getFromIndex(7).setString("Mr Clutch Legend");
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setString("Sharpshooter");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(97);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(80);
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2);
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2[i].getBehavior("Text").setText("LEGENDARY! You won: " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString() + " - " + runtimeScene.getGame().getVariables().getFromIndex(1).getAsString() + "!");
}
}
{runtimeScene.getGame().getVariables().getFromIndex(6).concatenateString(", " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString());
}
}

}

}

};gdjs.Lobby_32ScreenCode.eventsList4 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(0).getAsNumber() <= 50);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Common");
}

{ //Subevents
gdjs.Lobby_32ScreenCode.eventsList0(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(0).getAsNumber() <= 80);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Rare");
}

{ //Subevents
gdjs.Lobby_32ScreenCode.eventsList1(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(0).getAsNumber() <= 95);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Epic");
}

{ //Subevents
gdjs.Lobby_32ScreenCode.eventsList2(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Legendary");
}

{ //Subevents
gdjs.Lobby_32ScreenCode.eventsList3(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.Lobby_32ScreenCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("CollectionText"), gdjs.Lobby_32ScreenCode.GDCollectionTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("GemsText"), gdjs.Lobby_32ScreenCode.GDGemsTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("SelectedText"), gdjs.Lobby_32ScreenCode.GDSelectedTextObjects2);
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDGemsTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDGemsTextObjects2[i].getBehavior("Text").setText("Gems: " + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber()) + "    Wins: " + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDCollectionTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDCollectionTextObjects2[i].getBehavior("Text").setText("Your players: " + runtimeScene.getGame().getVariables().getFromIndex(6).getAsString());
}
}
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDSelectedTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDSelectedTextObjects2[i].getBehavior("Text").setText("Selected: " + runtimeScene.getGame().getVariables().getFromIndex(7).getAsString() + " (" + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString() + ") - " + runtimeScene.getGame().getVariables().getFromIndex(1).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isLobbyGameRunning();
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(5).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Format1v1Button"), gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2);
{runtimeScene.getGame().getVariables().getFromIndex(4).setString("1v1");
}
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2[i].getBehavior("Text").setText("Format: 1v1 Duel (15 min)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Format3v3Button"), gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2);
{runtimeScene.getGame().getVariables().getFromIndex(4).setString("3v3");
}
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2[i].getBehavior("Text").setText("Format: 3v3 Street (15 min)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Format5v5Button"), gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2);
{runtimeScene.getGame().getVariables().getFromIndex(4).setString("5v5");
}
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2[i].getBehavior("Text").setText("Format: 5v5 Pro (15 min)");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayAloneButton"), gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(5).setBoolean(false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BuyGemsButton"), gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(9).add(500);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LuckyBoxButton"), gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2);

{
const variables = new gdjs.VariablesContainer();
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("Roll", variable);
}
{
const variable = new gdjs.Variable();
variable.setNumber(0);
variables._declare("Pick", variable);
}
gdjs.Lobby_32ScreenCode.localVariables.push(variables);
}
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() >= 100);
}
}
if (isConditionTrue_0) {
{gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(0).setNumber(gdjs.randomInRange(1, 100));
}
{gdjs.Lobby_32ScreenCode.localVariables[0].getFromIndex(1).setNumber(gdjs.randomInRange(1, 3));
}
{runtimeScene.getGame().getVariables().getFromIndex(9).sub(100);
}

{ //Subevents
gdjs.Lobby_32ScreenCode.eventsList4(runtimeScene);} //End of subevents
}
gdjs.Lobby_32ScreenCode.localVariables.pop();

}


{

gdjs.copyArray(runtimeScene.getObjects("LuckyBoxButton"), gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1[k] = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber() < 100);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxResultText"), gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects1);
{for(var i = 0, len = gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects1.length ;i < len;++i) {
    gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects1[i].getBehavior("Text").setText("Not enough gems! Win matches (+200) or buy gems.");
}
}
}

}


};gdjs.Lobby_32ScreenCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.storage.readNumberFromJSONFile("HoopsStars", "Gems", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(9));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("HoopsStars", "Wins", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(8));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("HoopsStars", "StatShot", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(3));
}
{gdjs.evtTools.storage.readNumberFromJSONFile("HoopsStars", "StatDunk", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(2));
}
{gdjs.evtTools.storage.readStringFromJSONFile("HoopsStars", "SelectedPlayer", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(7));
}
{gdjs.evtTools.storage.readStringFromJSONFile("HoopsStars", "OwnedPlayers", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(6));
}
{gdjs.evtTools.storage.readStringFromJSONFile("HoopsStars", "Rarity", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0));
}
{gdjs.evtTools.storage.readStringFromJSONFile("HoopsStars", "AbilityName", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(1));
}
{gdjs.evtTools.storage.readStringFromJSONFile("HoopsStars", "MatchFormat", runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(4));
}
}

}


{

gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1.length = 0;

gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1.length = 0;

gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1.length = 0;

gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1.length = 0;

gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1_1final.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1_1final.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1_1final.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1_1final.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BuyGemsButton"), gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2);
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1_1final.indexOf(gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[j]) === -1 )
            gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1_1final.push(gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("LuckyBoxButton"), gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2);
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1_1final.indexOf(gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[j]) === -1 )
            gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1_1final.push(gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Format1v1Button"), gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2);
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1_1final.indexOf(gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[j]) === -1 )
            gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1_1final.push(gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Format3v3Button"), gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2);
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1_1final.indexOf(gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[j]) === -1 )
            gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1_1final.push(gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Format5v5Button"), gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2);
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[i].IsClicked(null) ) {
        isConditionTrue_1 = true;
        gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[k] = gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1_1final.indexOf(gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[j]) === -1 )
            gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1_1final.push(gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1_1final, gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1);
gdjs.copyArray(gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1_1final, gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1);
gdjs.copyArray(gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1_1final, gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1);
gdjs.copyArray(gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1_1final, gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1);
gdjs.copyArray(gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1_1final, gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "Gems", runtimeScene.getGame().getVariables().getFromIndex(9).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "Wins", runtimeScene.getGame().getVariables().getFromIndex(8).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "StatShot", runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "StatDunk", runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "SelectedPlayer", runtimeScene.getGame().getVariables().getFromIndex(7).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "OwnedPlayers", runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "Rarity", runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "AbilityName", runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("HoopsStars", "MatchFormat", runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber());
}
}

}


};gdjs.Lobby_32ScreenCode.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("LobbyButton"), gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1.length;i<l;++i) {
    if ( gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1[k] = gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1[i];
        ++k;
    }
}
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.multiplayer.isLobbiesWindowOpen(runtimeScene));
}
if (isConditionTrue_0) {
{gdjs.multiplayer.openLobbiesWindow(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.hasLobbyGameJustStarted();
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{


gdjs.Lobby_32ScreenCode.eventsList5(runtimeScene);
}


{


gdjs.Lobby_32ScreenCode.eventsList6(runtimeScene);
}


};

gdjs.Lobby_32ScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects5.length = 0;

gdjs.Lobby_32ScreenCode.eventsList7(runtimeScene);
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDLobbyButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDBackgroundObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDTitleTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDGemsTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDBoxResultTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDCollectionTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDSelectedTextObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDPlayAloneButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat1v1ButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat3v3ButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDFormat5v5ButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDLuckyBoxButtonObjects5.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects1.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects2.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects3.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects4.length = 0;
gdjs.Lobby_32ScreenCode.GDBuyGemsButtonObjects5.length = 0;


return;

}

gdjs['Lobby_32ScreenCode'] = gdjs.Lobby_32ScreenCode;
