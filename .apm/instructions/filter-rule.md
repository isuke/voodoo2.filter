---
description: "filter rule"
applyTo: "*"
---

# フィルタールール

`Voodoo2.advancedfilter` は Path of Exile 2 用アイテムフィルターの元ファイル(Advanced Filter 形式)です。
ルールを追加・変更するときは以下の規約に従ってください。

## ファイル構成

| ファイル | 役割 |
|---|---|
| `Voodoo2.advancedfilter` | フィルター本体 |
| `colors.json` | 色の定義(`{ "name", "hex" }`)。`Var("〇〇 Color")` で参照 |
| `variables.json` | 装備クラスのグループ(`Equipments` `Weapons` `One Hand Weapons` `Two Hand Weapons` `Gears` `Jewelries` `Accessories`)のみ。`Var("〇〇")` で参照 |
| `properties.json` | スクリプト(T1〜T4)ごとの `Prop(...)` の Show/Hide 値 |
| `options.json` | 出力オプション(Hide ブロックにドロップ音無効化を付与) |

## 書式

- インデントは **スペース4つ**。子ブロックは親より1段深くする。
- セクションは80桁の `#` で囲んだ見出しで区切る。

```
################################################################################
# Section Name                                                                 #
################################################################################
```

- セクション内のサブ見出しは `#` / `# 名前` / `#` の3行で書く(例: `# Jewelry(Amulet/Ring)`)。
- ブロック同士は空行1つで区切る。`Fork` / `Mixin` の前にも空行を1つ入れる。
- 行末に価格などのメモを書かない(ブロック名の後ろに値を書くと文法エラーになる)。
- 色は `colors.json` に定義して `Var("〇〇 Color")` で参照する。新しい色が必要なら `colors.json` に追加する。
- フォントサイズ・音・エフェクト色・アイコン形状・アイテム名は `Var(...)` を使わず、値を直接書く。
- `variables.json` には装備クラスのグループ以外の変数を追加しない。

## Rareness

価格に応じて次の段階を使い分ける。Currency・Fragments・Gem などで共通のスタイルにする。

価格の目安(divine = div、chaos = c):

| 段階 | 目安 |
|---|---|
| Sublime | 約10div 以上 |
| Lofty | 約1div 〜 10div |
| Precious | 約5c 〜 1div |
| Trivial | 1c 超 〜 5c (ルール上は数c程度のリーグアイテムなども含む) |
| Cheap | 約1c 以下、または序盤しか使わないもの |

目安はカテゴリー内での相対的な価値も考慮して決める。価格は poe.ninja を参照する。

## 見た目

全体を通して統一された見た目にするため、セクションごとに色・形・エフェクトを使い分ける。
見た目のルールは基本ルールが存在する他、Equipmentだけは特別なルールで定義される。

### 基本ルール/Equipment ルールで共通のルール

Sound はルールで指定がなければデフォルトを用いる。

非表示アイテムは FontSize `18`、BackgroundColor デフォルトを用いる。

### 基本ルール

Rareness ごとに以下の見た目を設定する。

| Rareness   | FontSize | BackgroundColor               | MinimapIcon Size | MinimapIcon Color  | MinimapIcon Shape  | PlayEffect                | Sound |
|------------|----------|-------------------------------|------------------|--------------------|--------------------|---------------------------|-------|
| Sublime    | `45`     | `Var("Sublime BG Color")`     | `Large`          | そのセクションの色 | そのセクションの形 | そのセクションの色        | `PlayAlertSoundPositional 1 300` (Currency のみ `CustomAlertSoundOptional`) |
| Lofty      | `42`     | `Var("Lofty BG Color")`       | `Medium`         | そのセクションの色 | そのセクションの形 | そのセクションの色        | `PlayAlertSoundPositional 6 300` (Currency のみ `CustomAlertSoundOptional`) |
| Precious   | `38`     | `Var("Precious BG Color")`    | `Small`          | そのセクションの色 | そのセクションの形 | そのセクションの色        | なし                             (Currency のみ `CustomAlertSoundOptional`) |
| Trivial    | `36`     | `Var("Trivial BG Color") 240` | `Small`          | そのセクションの色 | そのセクションの形 | そのセクションの色 `Temp` | なし |
| Cheap      | `32`     | `Var("Cheap BG Color") 200`   | なし             | なし               | なし               | なし                      | デフォルト |

セクションごとの値は以下。

| セクション            | Text/Border Color         | MinimapIcon/PlayEffect Color | MinimapIcon Shape |
|-----------------------|---------------------------|------------------------------|-------------------|
| Gold                  | `Var("Gold Color")`       | `Yellow`                     | `Circle`          | 
| Fragment              | `Var("Fragment Color")`   | `Brown`                      | `Star`            | 
| Omen                  | `Var("Omen Color")`       | `Brown`                      | `Circle`          |
| Gem                   | `Var("Gem Color")`        | `Blue`                       | `Triangle`        |
| Flask                 | `Var("Flask Color")`      | `Blue`                       | `Raindrop`        |
| Charm                 | `Var("Charm Color")`      | `Brown`                      | `Raindrop`        |
| Tablet                | `Var("Tablet Color")`     | `White`                      | `Square`          |
| Jewel                 | `Var("Jewel Color")`      | `Grey`                       | `Kite`            |
| Augment               | `Var("Augment Color")`    | `Blue`                       | `Square`          |
| Essence               | `Var("Essence Color")`    | `Blue`                       | `Star`            |
| Delirium              | `Var("Delirium Color")`   | `Blue`                       | `Star`            |
| Expedition            | `Var("Expedition Color")` | `Blue`                       | `Star`            |
| Breach                | `Var("Breach Color")`     | `Brown`                      | `Star`            |
| Abyss                 | `Var("Abyss Color")`      | `Green`                      | `Star`            |
| Aldur                 | `Var("Aldur Color")`      | `Pink`                       | `Star`            |
| Forgemark             | `Var("Forgemark Color")`  | `Orange`                     | `Star`            |
| Waystone              | `Var("Waystone Color")`   | `White`                      | `Hexagon`         |
| Trial of the Sekhemas | `Var("Trial Color")`      | `Brown`                      | `Cross`           |
| The Trial of Chaos    | `Var("Trial Color")`      | `Brown`                      | `Cross`           |
| Currency              | `Var("Currency Color")`   | Rarenessに応じて変化         | `Circle`          |
| Quest Item            | `Var("Quest Item Color")` | `Green`                      | `Square`          | 
| Error                 | `255 0 0`                 | `Red`                        | `Star`            |

Currency の MinimapIcon/PlayEffect Color と Custom Alert Sound は以下。

| Rareness   | MinimapIcon/PlayEffect Color | Custom Alert Sound                    |
|------------|------------------------------|---------------------------------------|
| Sublime    | `Red`                        | `"./Sounds/SublimeCurrency.wav" 300`  |
| Lofty      | `Yellow`                     | `"./Sounds/LoftyCurrency.wav" 300`    |
| Precious   | `White`                      | `"./Sounds/PreciousCurrency.wav" 300` |
| Trivial    | `Grey Temp`                  | デフォルト                            |
| Cheap      | なし                         | デフォルト                            |

Flask のように、ドロップレベルとエリアレベルの組み合わせで不要になったものは `Hide` にする。
Currency も同様に Rareness とエリアレベル組み合わせで不要になったものは `Hide` にする。

#### スタック数

スタックできるアイテムのうち、1個あたりの価値が低いものはスタック数で Rareness を決める。

| アイテム                                     | Lofty  | Precious | Trivial | Cheap  |
|----------------------------------------------|--------|----------|---------|--------|
| Breach Splinter / Simulacrum Splinter        | 20 以上 | 8 以上   | 2 以上  | 1      |
| Verisium                                     | 1000 以上 | 150 以上 | 30 以上 | 30 未満 |

Currency は Precious・Trivial・Cheap のものがまとまって落ちたとき、1段階上の Rareness で表示する。

| 元の Rareness | 条件           | 表示する Rareness |
|---------------|----------------|-------------------|
| Precious      | StackSize ≥ 5  | Lofty             |
| Trivial       | StackSize ≥ 5  | Precious          |
| Cheap         | StackSize ≥ 10 | Trivial           |

Gold のスタック数による見た目は Gold ブロックに直接定義しているので、ここでは扱わない。

#### Waystone のティアアップ

今いるエリアより高いティアの Waystone(ティアアップ)は Border Color を `Var("Waystone Upgrade Color")` で上書きする。
しきい値は NeverSink フィルターと同じで、次の AreaLevel 未満で拾ったときに上書きする。

| WaystoneTier | 1  | 2  | 3  | 4  | 5  | 6  | 7  | 8  | 9  | 10 | 11 | 12 | 13 | 14 | 15 | 16〜 |
|--------------|----|----|----|----|----|----|----|----|----|----|----|----|----|----|----|------|
| AreaLevel <  | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 72 | 73 | 74 | 75 | 76 | 78 | 79 | 80   |

#### Waystone の特別な状態

エンチャント付き、または汚染済みで mod が 7 個以上の Waystone は、ティア別の見た目より優先して上書きする。

| 条件                                     | Text/Border Color         | WaystoneTier 14 以上 | WaystoneTier 13 以下 |
|------------------------------------------|---------------------------|----------------------|----------------------|
| `AnyEnchantment True`                    | `Var("Enchanted Color")`  | Sublime              | Lofty                |
| `Corrupted True` かつ mod 7 個以上       | `Var("Corrupted Color")`  | Sublime              | Lofty                |

mod の数は `HasExplicitMod >= 7 "a" "o" "e" "u" "i" "y"` で数える(NeverSink と同じ書き方)。
両方に当てはまるときは Corrupted を優先する。

### Unique ルール

Unique アイテムはクラスに関係なく Unique セクションでまとめて扱う(Equipment より前に置く)。
Text/Border Color は `Var("Unique Item Color")`、MinimapIcon/PlayEffect Color は `Brown`、MinimapIcon Shape は `UpsideDownHouse` を使う。
FontSize・BackgroundColor・MinimapIcon Size・Sound は基本ルールの Rareness に従う。

BaseType ごとの Rareness は NeverSink フィルターのユニーク段階分けを元にする。

| Rareness | NeverSink の段階                                        |
|----------|---------------------------------------------------------|
| Sublime  | T1                                                      |
| Lofty    | T2、複数ユニークがあるベースの高額なもの                |
| Precious | 複数ユニークがあるベース、ボスドロップの T3、T3         |
| Trivial  | T4                                                      |
| Precious | どの段階にもないユニーク(新しいユニークなど)          |

Unique は次の特別な状態のとき、Rareness に関係なく Sublime の見た目にする。

- 二重汚染(`TwiceCorrupted True`)
- Vaal の Unique mod 付き(`HasVaalUniqueMod True`)
- Quality 21 以上
- ソケットが多い(下の「ソケットが多い装備」と同じ条件)

### Equipment ルール

Equipment は基本ルールとは別のルールにもとづいて見た目を設定する。

MinimapIcon Shape は共通して `UpsideDownHouse` を用いる。

まず、RarityごとにTextColor と FontSize を設定する。

| Rarity  | Text Color                 | FontSize | MinimapIcon       | PlayEffect    |
|---------|----------------------------|----------|-------------------|---------------|
| Rare    | `Var("Rare Item Color")`   | `36`     | なし              | なし          |
| Magic   | `Var("Magic Item Color")`  | `32`     | なし              | なし          |
| Normal  | `Var("Normal Item Color")` | `32`     | なし              | なし          |

Unique は Unique ルールに従うため、Equipment では扱わない。

Jewelry(Amulet/Ring) と Belts については Border Color を`Var("Jewelry Color")` に設定する。

Rare は Base Tier ごとに見た目を上書きする。Base Tier は NeverSink フィルターの Rare 装備の段階分けを元にする。

| Base Tier | NeverSink の段階                       | FontSize                   | MinimapIcon    | PlayEffect    |
|-----------|----------------------------------------|----------------------------|----------------|---------------|
| Very Good | Jewellery T1 / Gear T1                 | `42`                       | `Medium Yellow`| `Yellow`      |
| Good      | Jewellery T2 / Gear T2                 | デフォルト（上書きしない） | `Small Yellow` | `Yellow Temp` |
| Decent    | Jewellery T3・T4 / Gear T3・T4         | デフォルト（上書きしない） | なし           | なし          |
| それ以外  | —                                      | デフォルト（上書きしない） | なし           | なし          |

Decent は現在コメントアウトしていて使っていない。そのため Decent のベースもエンドゲームでは「それ以外」と同じく `Hide` になる。

エンドゲーム(AreaLevel 65 以上)では、Base Tier「それ以外」(現在は Decent も含む)の Rare と、Magic・Normal を `Hide` にする。
ただし次のいずれかに当てはまるものは表示する。

- Unidentified Item Tier が 2 以上(Rare・Magic)
- Quality > 0
- Sockets > 0(Weapon/Gear のみ)

AreaLevel 65 未満では、Rare・Magic・Normal とも Jewelry は表示し、Belts・Weapon/Gear は `Prop("Rare Equipment Activity")` / `Prop("Magic Equipment Activity")` / `Prop("Normal Equipment Activity")` に従う。

次に Unidentified Item Tier ごとに FontSize / Text Color / Border Color を上書きする。
加えて MinimapIcon と PlayEffect も設定する。

| Unidentified Item Tier | FontSize                   | Text Color / Border Color  | MinimapIcon     | PlayEffect   |
|------------------------|----------------------------|----------------------------|-----------------|--------------|
| 4〜                    | `42`                       | `Var("Tier4 Color")`       | `Large Red`     | `Red`        |
| 3                      | `40`                       | `Var("Tier3 Color")`       | `Medium Yellow` | `Yellow`     |
| 2                      | デフォルト（上書きしない） | デフォルト（上書きしない） | `Small White`   | `White Temp` |
| 1                      | デフォルト（上書きしない） | デフォルト（上書きしない） | なし            | なし         |

次に、Item Level ごとに Background Color を設定する。定義は以下である。

| Item Level | Background Color                   |
|------------|------------------------------------|
| 82〜       | `Var("High ItemLevel BG Color")`   |
| 75〜81     | `Var("Middle ItemLevel BG Color")` |
| 〜74       | デフォルト（上書きしない）         |

最後に、クオリティ・ソケットがあれば見た目を上書きする。

| 対象                         | 条件        | Text Color                              | Border Color                            | Background Color         |
|------------------------------|-------------|-----------------------------------------|-----------------------------------------|--------------------------|
| Jewelry(Amulet/Ring)・Belts | Quality > 0 | `Var("Has Quality Accessory Color")`    | `Var("Has Quality Accessory Color")`    | `Var("Lofty BG Color")`  |
| Weapon/Gear                  | Quality > 0 | デフォルト(上書きしない)              | `Var("Salvage Color")`                  | デフォルト(上書きしない) |
| Weapon/Gear                  | Sockets > 0 | デフォルト(上書きしない)              | `Var("Salvage Color")`                  | デフォルト(上書きしない) |

クオリティ付きの Jewelry・Belts は貴重品なので目立たせる。


### 特別な状態(Equipment・Unique・Jewel 共通)

汚染・ミラー・エンチャントは Border Color で示す。1つの Mixin にまとめ、表の上にあるものほど優先する。

| 条件                  | Border Color             | 対象                         |
|-----------------------|--------------------------|------------------------------|
| `AnyEnchantment True` | `Var("Enchanted Color")` | Equipment・Unique            |
| `Corrupted True`      | `Var("Corrupted Color")` | Equipment・Unique・Jewel     |
| `Mirrored True`       | `Var("Corrupted Color")` | Equipment・Unique            |

Weapon/Gear の Quality・Sockets の Border Color(`Var("Salvage Color")`)は、これらより優先度が低い。

### 特に良い装備(Weapon/Gear)

汚染されていない(`Corrupted False`)Weapon/Gear のうち、次のものは Equipment ルールより前の独立したブロックで表示する。
見た目は FontSize `45`、Border Color `Var("Salvage Color")`、MinimapIcon `Large Red`、PlayEffect `Red`、Sound `PlayAlertSoundPositional 1 300` とし、Text Color だけ Rarity の色にする。

| 条件        | 対象クラス                                                                                   |
|-------------|----------------------------------------------------------------------------------------------|
| Quality ≥ 27 | すべて                                                                                       |
| Sockets ≥ 3  | Body Armours・Bows・Crossbows・Quarterstaves・Staves・Talismans・Two Hand Maces(ソケットが多い装備) |
| Sockets ≥ 2  | Boots・Bucklers・Foci・Gloves・Helmets・One Hand Maces・Sceptres・Shields・Spears・Wands(ソケットが多い装備) |

## コンパイル結果の大きさ

PoE が読み込めるフィルターは 2,097,152 バイトまで。`Mixin` は Fork の分岐数と掛け算でブロックを増やすので、装備に `Mixin` を足すときは大きさを確認する。

- 非表示にするだけのブロックは `Mixin` のある `Fork` に入れず、独立したブロックにする。
- 同じアクション(Border Color など)だけを変える `Mixin` は1つにまとめる。

## NeverSink のリストの更新

Unique の段階と Rare の Base Tier は NeverSink フィルター(現在は 0.10.4 の REGULAR)から抜き出している。
リーグや NeverSink のバージョンが変わったら、同じ段階の BaseType リストで置き換える。
