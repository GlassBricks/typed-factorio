// This is an auto-generated file. Do not edit directly!

/** @noSelfInFile */

import type { EntityType } from "factorio:prototype"

import type { VersionString } from "factorio:common"

/**
 * @noResolution
 */
declare module "factorio:runtime" {
  /**
   * Weight of an object. The weight is stored as a fixed-size 64 bit integer, with 16 bits reserved for decimal precision, meaning the smallest value step is `1/2^16`.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Weight.html Online documentation}
   */
  export type Weight = double
  export interface CircularParticleCreationSpecification {
    /**
     * Name of the {@link LuaEntityPrototype}.
     */
    readonly name: string
    readonly direction: float
    readonly direction_deviation: float
    readonly speed: float
    readonly speed_deviation: float
    readonly starting_frame_speed: float
    readonly starting_frame_speed_deviation: float
    readonly height: float
    readonly height_deviation: float
    readonly vertical_speed: float
    readonly vertical_speed_deviation: float
    readonly center: Vector
    readonly creation_distance: double
    readonly creation_distance_orientation: double
    readonly use_source_position: boolean
  }
  export type RaiseableEvents =
    | typeof defines.events.on_console_chat
    | typeof defines.events.on_player_crafted_item
    | typeof defines.events.on_player_fast_transferred
    | typeof defines.events.on_biter_base_built
    | typeof defines.events.on_market_item_purchased
    | typeof defines.events.script_raised_built
    | typeof defines.events.script_raised_destroy
    | typeof defines.events.script_raised_revive
    | typeof defines.events.script_raised_teleported
    | typeof defines.events.script_raised_set_tiles
  export type EventId<T extends object, F = unknown> = uint32 & {
    readonly _eventData: T & EventData
    readonly _filter: F
  }
  export type CustomEventId<T extends table> = EventId<T> & {
    _customEventIdBrand: any
  }
  /**
   * Information about the event that has been raised. The table can also contain other fields depending on the type of event. See {@linkplain https://lua-api.factorio.com/2.1.28/events.html the list of Factorio events} for more information on these.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EventData.html Online documentation}
   */
  export interface EventData {
    /**
     * The identifier of the event this handler was registered to.
     */
    readonly name: EventId<EventData> | string
    /**
     * The tick during which the event happened.
     */
    readonly tick: MapTick
    /**
     * The name of the mod that raised the event if it was raised using {@link LuaBootstrap#raise_event LuaBootstrap::raise_event}.
     */
    readonly mod_name?: string
  }
  export interface NthTickEventData {
    /**
     * The tick during which the event happened.
     */
    readonly tick: MapTick
    /**
     * The nth tick this handler was registered to.
     */
    readonly nth_tick: MapTick
  }
  export interface OldTileAndPosition {
    readonly old_tile: LuaTilePrototype
    readonly position: TilePosition
  }
  export interface PathfinderWaypoint {
    /**
     * The position of the waypoint on its surface.
     */
    readonly position: MapPosition
    /**
     * `true` if the path from the previous waypoint to this one goes through an entity that must be destroyed.
     */
    readonly needs_destroy_to_reach: boolean
  }
  export interface SelectedPrototypeData {
    /**
     * The base type of the prototype. E.g. `"entity"`.
     */
    readonly base_type: IDType
    /**
     * The `type` of the prototype. E.g. `"tree"`.
     */
    readonly derived_type: string
    /**
     * The `name` of the prototype. E.g. `"tree-05"`.
     */
    readonly name: string
    /**
     * The `name` of the quality prototype if any. E.g. `"normal"`.
     */
    readonly quality?: string
  }
  /**
   * Information about an individual segment in a segmented unit when the unit died.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PostSegmentDiedData.html Online documentation}
   */
  export interface PostSegmentDiedData {
    /**
     * The segment's position when the unit died, if it had one.
     */
    readonly position?: MapPosition
    /**
     * The segment's orientation when the unit died, if it had one.
     */
    readonly orientation?: RealOrientation
  }
  /**
   * ## Union members
   * - `"input"`
   * - `"output"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BeltConnectionType.html Online documentation}
   */
  export type BeltConnectionType = "input" | "output"
  /**
   * Identifies a statistics prototype, depending on the statistics type.
   *
   * ## Union members
   * - {@link ItemWithQualityID}: Used with item production statistics.
   * - {@link FluidID}: Used with fluid production statistics.
   * - {@link EntityWithQualityID}: Used with electric network, entity build count, and kill count statistics.
   * - {@link EntityID}: Used with pollution statistics.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FlowStatisticsID.html Online documentation}
   */
  export type FlowStatisticsID = ItemWithQualityID | FluidID | EntityWithQualityID | EntityID
  export type ItemStackIndex = uint16
  export type LogisticFilterIndex = uint16
  export type LogisticSectionIndex = uint8
  export type ItemCountType = uint32
  /**
   * A string that specifies how the inputs should be compared.
   *
   * While the API accepts both versions for `"less/greater than or equal to"` and `"not equal"`, it'll always return `"≥"`, `"≤"` or `"≠"` respectively when reading them back.
   *
   * ## Union members
   * - `"="`: "equal to"
   * - `">"`: "greater than"
   * - `"<"`: "lesser than"
   * - `"≥"`: "greater than or equal to"
   * - `">="`: "greater than or equal to"
   * - `"≤"`: "lesser than or equal to"
   * - `"<="`: "lesser than or equal to"
   * - `"≠"`: "not equal to"
   * - `"!="`: "not equal to"
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ComparatorString.html Online documentation}
   */
  export type ComparatorString = "=" | ">" | "<" | "≥" | ">=" | "≤" | "<=" | "≠" | "!="
  export type ComparatorStringRead = "=" | ">" | "<" | "≥" | "≤" | "≠"
  export type SpriteType =
    | "item"
    | "entity"
    | "technology"
    | "recipe"
    | "fluid"
    | "tile"
    | "item-group"
    | "virtual-signal"
    | "shortcut"
    | "achievement"
    | "equipment"
    | "ammo-category"
    | "decorative"
    | "space-connection"
    | "space-location"
    | "surface"
    | "airborne-pollutant"
    | "asteroid-chunk"
    | "quality"
    | "file"
    | "utility"
  /**
   * It can be either the name of a {@link import("factorio:prototype").SpritePrototype SpritePrototype} defined in the data stage, or a path in form "type/name" or "type.name".
   *
   * The validity of a SpritePath can be verified at runtime using {@link LuaHelpers#is_valid_sprite_path LuaHelpers::is_valid_sprite_path}.
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/SpritePath.html > The supported types are:}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpritePath.html Online documentation}
   */
  export type SpritePath = (string & { _?: never }) | `${SpriteType}${"/" | "."}${string}`
  /**
   * Parameters that affect the look and control of the game. Updating any of the member attributes here will immediately take effect in the game engine.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.html Online documentation}
   */
  export interface GameViewSettings {
    /**
     * Show the controller GUI elements. This includes the toolbar, the selected tool slot, the armour slot, and the gun and ammunition slots.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_controller_gui.html Online documentation}
     */
    show_controller_gui: boolean
    /**
     * Show the chart in the upper right-hand corner of the screen.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_minimap.html Online documentation}
     */
    show_minimap: boolean
    /**
     * Show research progress and name in the upper right-hand corner of the screen.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_research_info.html Online documentation}
     */
    show_research_info: boolean
    /**
     * Show overlay icons on entities. Also known as "alt-mode".
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_entity_info.html Online documentation}
     */
    show_entity_info: boolean
    /**
     * Show the flashing alert icons next to the player's toolbar.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_alert_gui.html Online documentation}
     */
    show_alert_gui: boolean
    /**
     * When `true` (the default), mousing over an entity will select it. Otherwise, moving the mouse won't update entity selection.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.update_entity_selection.html Online documentation}
     */
    update_entity_selection: boolean
    /**
     * When `true` (`false` is default), the rails will always show the rail block visualisation.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_rail_block_visualisation.html Online documentation}
     */
    show_rail_block_visualisation: boolean
    /**
     * Shows or hides the buttons row.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_side_menu.html Online documentation}
     */
    show_side_menu: boolean
    /**
     * Shows or hides the pins GUI on the right side of the screen.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_pins_gui.html Online documentation}
     */
    show_pins_gui: boolean
    /**
     * Shows or hides the view options when map is opened.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_map_view_options.html Online documentation}
     */
    show_map_view_options: boolean
    /**
     * Shows or hides the tooltip that is displayed when selecting an entity.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_entity_tooltip.html Online documentation}
     */
    show_entity_tooltip: boolean
    /**
     * Shows or hides quickbar of shortcuts.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_quickbar.html Online documentation}
     */
    show_quickbar: boolean
    /**
     * Shows or hides the shortcut bar.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_shortcut_bar.html Online documentation}
     */
    show_shortcut_bar: boolean
    /**
     * Shows or hides the crafting queue.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_crafting_queue.html Online documentation}
     */
    show_crafting_queue: boolean
    /**
     * Shows or hides the tool window with the weapons and armor.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_tool_bar.html Online documentation}
     */
    show_tool_bar: boolean
    /**
     * Shows or hides the mouse and keyboard/controller button hints in the bottom left corner if they are enabled in the interface settings.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_hotkey_suggestions.html Online documentation}
     */
    show_hotkey_suggestions: boolean
    /**
     * Shows or hides the surface list while in Remote View.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.show_surface_list.html Online documentation}
     */
    show_surface_list: boolean
    /**
     * Makes tall entities translucent and unselectable.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GameViewSettings.hide_tall_entities.html Online documentation}
     */
    hide_tall_entities: boolean
  }
  /**
   * Precision is ignored beyond four decimals - `0.56789` results in `0.5678` and means 56.78% etc. Values can range from `-1000.0000` to `1000.0000`.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EffectValue.html Online documentation}
   */
  export type EffectValue = float
  /**
   * @example
   * -- These are the effects of the vanilla Speed Module 3
   * {speed = 0.5, consumption = 0.7, quality = -0.025}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Effect.html Online documentation}
   */
  export interface Effect {
    readonly consumption?: EffectValue
    readonly speed?: EffectValue
    readonly productivity?: EffectValue
    readonly pollution?: EffectValue
    readonly quality?: EffectValue
  }
  /**
   * `math.huge` represents the maximum possible tick.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapTick.html Online documentation}
   */
  export type MapTick = uint64
  /**
   * @see BlueprintSignalIconWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintSignalIcon.html Online documentation}
   */
  export interface BlueprintSignalIcon {
    /**
     * The icon to use.
     */
    readonly signal: SignalID
    /**
     * Index of the icon in the blueprint icons slots. An integer in the range [1, 4].
     */
    readonly index: uint32
  }
  /**
   * Write form of {@link BlueprintSignalIcon}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintSignalIcon.html Online documentation}
   */
  export interface BlueprintSignalIconWrite {
    /**
     * The icon to use.
     */
    readonly signal: SignalIDWrite
    /**
     * Index of the icon in the blueprint icons slots. An integer in the range [1, 4].
     */
    readonly index: uint32
  }
  /**
   * A number between 0 and 255 inclusive, represented by one of the following named strings or the string version of the number. For example `"10"` and `"decals"` are both valid. Higher values are rendered above lower values.
   *
   * ## Union members
   * - `string`: A string of a number
   * - `"zero"`: 0
   * - `"background-transitions"`: 1
   * - `"under-tiles"`: 2
   * - `"decals"`: 10
   * - `"above-tiles"`: 11
   * - `"ground-layer-1"`: 12
   * - `"ground-layer-2"`: 13
   * - `"ground-layer-3"`: 14
   * - `"ground-layer-4"`: 15
   * - `"ground-layer-5"`: 16
   * - `"lower-radius-visualization"`: 29
   * - `"radius-visualization"`: 30
   * - `"transport-belt-integration"`: 65
   * - `"resource"`: 66
   * - `"building-smoke"`: 67
   * - `"rail-stone-path-lower"`: 68
   * - `"rail-stone-path"`: 76
   * - `"rail-tie"`: 84
   * - `"decorative"`: 92
   * - `"ground-patch"`: 93
   * - `"ground-patch-higher"`: 94
   * - `"ground-patch-higher2"`: 95
   * - `"rail-chain-signal-metal"`: 96
   * - `"rail-screw"`: 97
   * - `"rail-metal"`: 100
   * - `"remnants"`: 102
   * - `"floor"`: 103
   * - `"transport-belt"`: 104
   * - `"transport-belt-endings"`: 105
   * - `"floor-mechanics-under-corpse"`: 106
   * - `"corpse"`: 107
   * - `"floor-mechanics"`: 108
   * - `"item"`: 109
   * - `"transport-belt-reader"`: 117
   * - `"lower-object"`: 118
   * - `"transport-belt-circuit-connector"`: 120
   * - `"lower-object-above-shadow"`: 121
   * - `"lower-object-overlay"`: 122
   * - `"object-under"`: 123
   * - `"object"`: 124
   * - `"cargo-hatch"`: 125
   * - `"higher-object-under"`: 126
   * - `"higher-object-above"`: 127
   * - `"train-stop-top"`: 128
   * - `"item-in-inserter-hand"`: 129
   * - `"above-inserters"`: 130
   * - `"wires"`: 131
   * - `"under-elevated"`: 132
   * - `"elevated-rail-stone-path-lower"`: 133
   * - `"elevated-rail-stone-path"`: 134
   * - `"elevated-rail-tie"`: 135
   * - `"elevated-rail-screw"`: 136
   * - `"elevated-rail-metal"`: 137
   * - `"elevated-rail-above-metal"`: 138
   * - `"elevated-lower-object"`: 141
   * - `"elevated-object"`: 142
   * - `"elevated-higher-object"`: 143
   * - `"fluid-visualization"`: 149
   * - `"wires-above"`: 150
   * - `"entity-info-icon"`: 153
   * - `"entity-info-icon-above"`: 154
   * - `"explosion"`: 157
   * - `"projectile"`: 158
   * - `"smoke"`: 159
   * - `"air-object"`: 160
   * - `"air-entity-info-icon"`: 161
   * - `"light-effect"`: 162
   * - `"selection-box"`: 187
   * - `"higher-selection-box"`: 188
   * - `"collision-selection-box"`: 189
   * - `"arrow"`: 190
   * - `"cursor"`: 226
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RenderLayer.html Online documentation}
   */
  export type RenderLayer =
    | `${bigint}`
    | "zero"
    | "background-transitions"
    | "under-tiles"
    | "decals"
    | "above-tiles"
    | "ground-layer-1"
    | "ground-layer-2"
    | "ground-layer-3"
    | "ground-layer-4"
    | "ground-layer-5"
    | "lower-radius-visualization"
    | "radius-visualization"
    | "transport-belt-integration"
    | "resource"
    | "building-smoke"
    | "rail-stone-path-lower"
    | "rail-stone-path"
    | "rail-tie"
    | "decorative"
    | "ground-patch"
    | "ground-patch-higher"
    | "ground-patch-higher2"
    | "rail-chain-signal-metal"
    | "rail-screw"
    | "rail-metal"
    | "remnants"
    | "floor"
    | "transport-belt"
    | "transport-belt-endings"
    | "floor-mechanics-under-corpse"
    | "corpse"
    | "floor-mechanics"
    | "item"
    | "transport-belt-reader"
    | "lower-object"
    | "transport-belt-circuit-connector"
    | "lower-object-above-shadow"
    | "lower-object-overlay"
    | "object-under"
    | "object"
    | "cargo-hatch"
    | "higher-object-under"
    | "higher-object-above"
    | "train-stop-top"
    | "item-in-inserter-hand"
    | "above-inserters"
    | "wires"
    | "under-elevated"
    | "elevated-rail-stone-path-lower"
    | "elevated-rail-stone-path"
    | "elevated-rail-tie"
    | "elevated-rail-screw"
    | "elevated-rail-metal"
    | "elevated-rail-above-metal"
    | "elevated-lower-object"
    | "elevated-object"
    | "elevated-higher-object"
    | "fluid-visualization"
    | "wires-above"
    | "entity-info-icon"
    | "entity-info-icon-above"
    | "explosion"
    | "projectile"
    | "smoke"
    | "air-object"
    | "air-entity-info-icon"
    | "light-effect"
    | "selection-box"
    | "higher-selection-box"
    | "collision-selection-box"
    | "arrow"
    | "cursor"
  export interface IconDrawSpecification {
    readonly shift: Vector
    readonly scale: float
    readonly scale_for_many: float
    readonly render_layer: "entity-info-icon" | "entity-info-icon-above" | "air-entity-info-icon"
  }
  /**
   * What is shown in the map view. If a field is not given, that setting will not be changed.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapViewSettings.html Online documentation}
   */
  export interface MapViewSettings {
    readonly "show-logistic-network"?: boolean
    readonly "show-electric-network"?: boolean
    readonly "show-turret-range"?: boolean
    readonly "show-pollution"?: boolean
    readonly "show-networkless-logistic-members"?: boolean
    readonly "show-train-station-names"?: boolean
    readonly "show-player-names"?: boolean
    readonly "show-tags"?: boolean
    readonly "show-worker-robots"?: boolean
    readonly "show-rail-signal-states"?: boolean
    readonly "show-recipe-icons"?: boolean
    readonly "show-pipelines"?: boolean
    readonly "show-non-standard-map-info"?: boolean
  }
  /**
   * ## Union members
   * - `"entity"`: The normal entity selection box. Yellow by default.
   * - `"multiplayer-entity"`: The multiplayer entity selection box which gets tinted using {@link LuaPlayer#chat_color LuaPlayer::chat_color}. White by default.
   * - `"electricity"`: The selection box used to specify electric poles an entity is connected to. Light blue by default.
   * - `"copy"`: The selection box used when doing entity copy-paste. Green by default.
   * - `"not-allowed"`: The selection box used when specifying colliding entities. Red by default.
   * - `"pair"`: Light blue by default.
   * - `"logistics"`: Light blue by default.
   * - `"train-visualization"`: White by default.
   * - `"blueprint-snap-rectangle"`: Green by default.
   * - `"spidertron-remote-selected"`
   * - `"spidertron-remote-to-be-selected"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CursorBoxRenderType.html Online documentation}
   */
  export type CursorBoxRenderType =
    | "entity"
    | "multiplayer-entity"
    | "electricity"
    | "copy"
    | "not-allowed"
    | "pair"
    | "logistics"
    | "train-visualization"
    | "blueprint-snap-rectangle"
    | "spidertron-remote-selected"
    | "spidertron-remote-to-be-selected"
  export interface IconSequencePositioning {
    readonly inventory_index: defines.inventory
    readonly max_icons_per_row: uint8
    readonly max_icon_rows: uint8
    readonly shift: Vector
    readonly scale: float
    readonly separation_multiplier: float
    readonly multi_row_initial_height_modifier: float
  }
  /**
   * The name of a {@link LuaCollisionLayerPrototype}.
   * @example
   * "is_lower_object"
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CollisionLayerID.html Online documentation}
   */
  export type CollisionLayerID = string
  /**
   * @example
   * -- Most common collision mask of buildings:
   * collision_mask = {layers = {item = true, meltable = true, object = true, player = true, water_tile = true, is_object = true, is_lower_object = true}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CollisionMask.html Online documentation}
   */
  export interface CollisionMask {
    /**
     * Every key in the dictionary is the name of one {@link LuaCollisionLayerPrototype layer} the object collides with. The value is meaningless and always `true`. An empty table means that no layers are set.
     */
    readonly layers: Record<string, true>
    /**
     * Any two entities that both have this option enabled on their prototype and have an identical collision mask layers list will not collide. Other collision mask options are not included in the identical layer list check. This does mean that two different prototypes with the same collision mask layers and this option enabled will not collide. Defaults to `false`.
     */
    readonly not_colliding_with_itself?: boolean
    /**
     * Uses the prototypes position rather than its collision box when doing collision checks with tile prototypes. Allows the prototype to overlap colliding tiles up until its center point. This is only respected for character movement and cars driven by players. Defaults to `false`.
     */
    readonly consider_tile_transitions?: boolean
    /**
     * Any prototype with this collision option will only be checked for collision with other prototype's collision masks if they are a tile. Defaults to `false`.
     */
    readonly colliding_with_tiles_only?: boolean
  }
  export interface TileCollisionMask {
    /**
     * Every key in the dictionary is the name of one {@link LuaCollisionLayerPrototype layer} the object collides with. The value is meaningless and always `true`. An empty table means that no layers are set.
     */
    readonly layers: Record<string, true>
  }
  /**
   * Scroll policy of a {@link LuaGuiElement scroll pane}.
   *
   * ## Union members
   * - `"never"`
   * - `"dont-show-but-allow-scrolling"`
   * - `"always"`
   * - `"auto"`
   * - `"auto-and-reserve-space"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScrollPolicy.html Online documentation}
   */
  export type ScrollPolicy = "never" | "dont-show-but-allow-scrolling" | "always" | "auto" | "auto-and-reserve-space"
  export interface EmptySlotInfo {
    /**
     * The icon to use.
     */
    readonly sprite?: SpritePath
    /**
     * The tooltip caption to use.
     */
    readonly caption?: LocalisedString
    /**
     * The tooltip text to use.
     */
    readonly text?: LocalisedString
  }
  /**
   * Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
   *
   * ## Union members
   * - `"left"`
   * - `"right"`
   * - `"middle"`
   * - `"button-4"`
   * - `"button-5"`
   * - `"button-6"`
   * - `"button-7"`
   * - `"button-8"`
   * - `"button-9"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ActiveMouseButtonFlags.html Online documentation}
   */
  export interface ActiveMouseButtonFlags {
    readonly "left"?: true
    readonly "right"?: true
    readonly "middle"?: true
    readonly "button-4"?: true
    readonly "button-5"?: true
    readonly "button-6"?: true
    readonly "button-7"?: true
    readonly "button-8"?: true
    readonly "button-9"?: true
  }
  /**
   * ## Union members
   * - `"left"`
   * - `"right"`
   * - `"left-and-right"`: Sets both `"left"` and `"right"` flags.
   * - `"middle"`
   * - `"button-4"`
   * - `"button-5"`
   * - `"button-6"`
   * - `"button-7"`
   * - `"button-8"`
   * - `"button-9"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MouseButtonFlags.html Online documentation}
   */
  export type MouseButtonFlags = readonly (
    | "left"
    | "right"
    | "left-and-right"
    | "middle"
    | "button-4"
    | "button-5"
    | "button-6"
    | "button-7"
    | "button-8"
    | "button-9"
  )[]
  /**
   * State of a GUI {@link LuaGuiElement#switch_state switch}.
   *
   * ## Union members
   * - `"left"`
   * - `"right"`
   * - `"none"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SwitchState.html Online documentation}
   */
  export type SwitchState = "left" | "right" | "none"
  /**
   * ## Union members
   * - `"button"`: A clickable element. Relevant event: {@link OnGuiClickEvent on_gui_click}
   * - `"sprite-button"`: A `button` that displays a sprite rather than text. Relevant event: {@link OnGuiClickEvent on_gui_click}
   * - `"checkbox"`: A clickable element with a check mark that can be turned off or on. Relevant event: {@link OnGuiCheckedStateChangedEvent on_gui_checked_state_changed}
   * - `"flow"`: An invisible container that lays out its children either horizontally or vertically.
   * - `"frame"`: A non-transparent box that contains other elements. It can have a title (set via the `caption` attribute). Just like a `flow`, it lays out its children either horizontally or vertically. Relevant event: {@link OnGuiLocationChangedEvent on_gui_location_changed}
   * - `"label"`: A piece of text.
   * - `"line"`: A horizontal or vertical separation line.
   * - `"progressbar"`: A partially filled bar that can be used to indicate progress.
   * - `"table"`: An invisible container that lays out its children in a specific number of columns. The width of each column is determined by the widest element it contains.
   * - `"textfield"`: A single-line box the user can type into. Relevant events: {@link OnGuiTextChangedEvent on_gui_text_changed}, {@link OnGuiConfirmedEvent on_gui_confirmed}
   * - `"radiobutton"`: An element that is similar to a `checkbox`, but with a circular appearance. Clicking a selected radio button will not unselect it. Radio buttons are not linked to each other in any way. Relevant event: {@link OnGuiCheckedStateChangedEvent on_gui_checked_state_changed}
   * - `"sprite"`: An element that shows an image.
   * - `"scroll-pane"`: An invisible element that is similar to a `flow`, but has the ability to show and use scroll bars.
   * - `"drop-down"`: A drop-down containing strings of text. Relevant event: {@link OnGuiSelectionStateChangedEvent on_gui_selection_state_changed}
   * - `"list-box"`: A list of strings, only one of which can be selected at a time. Shows a scroll bar if necessary. Relevant event: {@link OnGuiSelectionStateChangedEvent on_gui_selection_state_changed}
   * - `"camera"`: A camera that shows the game at the given position on the given surface. It can visually track an {@link LuaGuiElement#entity entity} that is set after the element has been created.
   * - `"choose-elem-button"`: A button that lets the player pick from a certain kind of prototype, with optional filtering. Relevant event: {@link OnGuiElemChangedEvent on_gui_elem_changed}
   * - `"text-box"`: A multi-line `textfield`. Relevant event: {@link OnGuiTextChangedEvent on_gui_text_changed}
   * - `"slider"`: A horizontal number line which can be used to choose a number. Relevant event: {@link OnGuiValueChangedEvent on_gui_value_changed}
   * - `"minimap"`: A minimap preview, similar to the normal player minimap. It can visually track an {@link LuaGuiElement#entity entity} that is set after the element has been created.
   * - `"entity-preview"`: A preview of an entity. The {@link LuaGuiElement#entity entity} has to be set after the element has been created.
   * - `"empty-widget"`: An empty element that just exists. The root GUI elements `screen` and `relative` are `empty-widget`s.
   * - `"tabbed-pane"`: A collection of `tab`s and their contents. Relevant event: {@link OnGuiSelectedTabChangedEvent on_gui_selected_tab_changed}
   * - `"tab"`: A tab for use in a `tabbed-pane`.
   * - `"switch"`: A switch with three possible states. Can have labels attached to either side. Relevant event: {@link OnGuiSwitchStateChangedEvent on_gui_switch_state_changed}
   * - `"inventory"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GuiElementType.html Online documentation}
   */
  export type GuiElementType =
    | "button"
    | "sprite-button"
    | "checkbox"
    | "flow"
    | "frame"
    | "label"
    | "line"
    | "progressbar"
    | "table"
    | "textfield"
    | "radiobutton"
    | "sprite"
    | "scroll-pane"
    | "drop-down"
    | "list-box"
    | "camera"
    | "choose-elem-button"
    | "text-box"
    | "slider"
    | "minimap"
    | "entity-preview"
    | "empty-widget"
    | "tabbed-pane"
    | "tab"
    | "switch"
    | "inventory"
  export interface PrototypeWithQuality {
    /**
     * Name of a prototype.
     */
    readonly name: string
    /**
     * Name of a quality prototype. Always defined when reading, defaults to "normal" when writing.
     */
    readonly quality?: string
  }
  export interface PrototypeWithQualityRead {
    readonly name: string
    readonly quality: string
  }
  /**
   * A `string` specifying a type for {@link LuaGuiElement#elem_type choose elem buttons}. It's also used by {@link ElemID} for {@link LuaGuiElement#elem_tooltip LuaGuiElement::elem_tooltip}.
   *
   * ## Union members
   * - `"achievement"`
   * - `"decorative"`
   * - `"entity"`
   * - `"equipment"`
   * - `"fluid"`
   * - `"item"`
   * - `"item-group"`
   * - `"recipe"`
   * - `"signal"`
   * - `"technology"`
   * - `"tile"`
   * - `"asteroid-chunk"`
   * - `"space-location"`
   * - `"item-with-quality"`
   * - `"entity-with-quality"`
   * - `"recipe-with-quality"`
   * - `"equipment-with-quality"`
   * - `"ammo-category"`
   * - `"airborne-pollutant"`
   * - `"quality"`
   * - `"shortcut"`
   * - `"space-connection"`
   * - `"surface"`
   * - `"virtual-signal"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ElemType.html Online documentation}
   */
  export type ElemType =
    | "achievement"
    | "decorative"
    | "entity"
    | "equipment"
    | "fluid"
    | "item"
    | "item-group"
    | "recipe"
    | "signal"
    | "technology"
    | "tile"
    | "asteroid-chunk"
    | "space-location"
    | "item-with-quality"
    | "entity-with-quality"
    | "recipe-with-quality"
    | "equipment-with-quality"
    | "ammo-category"
    | "airborne-pollutant"
    | "quality"
    | "shortcut"
    | "space-connection"
    | "surface"
    | "virtual-signal"
  export interface ElemID {
    readonly type: ElemType
    /**
     * Name of a prototype as defined by `type`.
     */
    readonly name: string
    /**
     * Name of a quality prototype if `type` uses quality.
     */
    readonly quality?: string
    /**
     * Only loaded, and mandatory if `type` is `"signal"`.
     */
    readonly signal_type?: SignalIDType
  }
  export interface DebugVariablesFilter {
    /**
     * The kind of filter applied to this request. Default "all".
     */
    readonly filter?: "indexed" | "named" | "all"
    /**
     * When `filter` is "indexed", the index to start at.
     */
    readonly start?: int32
    /**
     * When `filter` is "indexed", the size of the requested page.
     */
    readonly count?: int32
  }
  /**
   * The supported subset of {@linkplain https://microsoft.github.io/debug-adapter-protocol/specification#Types_VariablePresentationHint DebugAdapter VariablePresentationHint}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DebugVariablePresentationHint.html Online documentation}
   */
  export interface DebugVariablePresentationHint {
    /**
     * The only supported kind is "virtual".
     */
    readonly kind?: "virtual"
    /**
     * The only supported attribute is "readOnly".
     */
    readonly attributes?: "readOnly"[]
    readonly lazy?: boolean
  }
  /**
   * The supported subset of {@linkplain https://microsoft.github.io/debug-adapter-protocol/specification#Types_Variable DebugAdapter Variable}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DebugVariable.html Online documentation}
   */
  export interface DebugVariable {
    readonly name: string
    readonly value: string
    readonly type?: string
    readonly variablesReference?: int32
    readonly namedVariables?: int32
    readonly indexedVariables?: int32
    readonly presentationHint?: DebugVariablePresentationHint
  }
  /**
   * A vector is a two-element array or dictionary containing the `x` and `y` components. The game will always provide the array format. Positive x goes east, positive y goes south.
   * @see VectorTable
   * @example
   * right = {1.0, 0.0}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Vector.html Online documentation}
   */
  export type Vector = readonly [float, float]
  /**
   * Table form of {@link Vector}.
   * @see Vector
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Vector.html Online documentation}
   */
  export interface VectorTable {
    readonly x: float
    readonly y: float
  }
  /**
   * Coordinates of a chunk in a {@link LuaSurface} where each integer `x`/`y` represents a different chunk. This uses the same format as {@link MapPosition}, meaning it can be specified either with or without explicit keys. A {@link MapPosition} can be translated to a ChunkPosition by dividing the `x`/`y` values by 32.
   * @see ChunkPositionArray
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ChunkPosition.html Online documentation}
   */
  export interface ChunkPosition {
    readonly x: int32
    readonly y: int32
  }
  /**
   * Array form of {@link ChunkPosition}.
   * @see ChunkPosition
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ChunkPosition.html Online documentation}
   */
  export type ChunkPositionArray = readonly [int32, int32]
  export interface ItemStackLocation {
    readonly inventory: defines.inventory
    readonly slot: uint32
  }
  export interface ItemWithQualityCount {
    /**
     * Name of the item prototype.
     */
    readonly name: string
    /**
     * Quality of the item prototype.
     */
    readonly quality: string
    /**
     * The number of items.
     */
    readonly count: ItemCountType
  }
  /**
   * An item filter may be specified in two ways, either as a string which is an item prototype name or as a table.
   *
   * If this is specified as a string that is an item prototype name, then quality is set to `"normal"` and the comparator is set to `"="`, so only normal quality items will match the filter.
   * @see ItemFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemFilter.html Online documentation}
   */
  export type ItemFilter =
    | {
        /**
         * The item.
         */
        readonly name?: LuaItemPrototype
        /**
         * The quality. Defaults to empty, so any quality items will match the filter.
         */
        readonly quality?: LuaQualityPrototype
        /**
         * The quality comparison type. Defaults to `"="`.
         */
        readonly comparator?: ComparatorStringRead
      }
    | string
  /**
   * Write form of {@link ItemFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemFilter.html Online documentation}
   */
  export type ItemFilterWrite =
    | {
        /**
         * The item.
         */
        readonly name?: ItemID
        /**
         * The quality. Defaults to empty, so any quality items will match the filter.
         */
        readonly quality?: QualityID
        /**
         * The quality comparison type. Defaults to `"="`.
         */
        readonly comparator?: ComparatorString
      }
    | string
  /**
   * @see SavedLogisticFiltersWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SavedLogisticFilters.html Online documentation}
   */
  export interface SavedLogisticFilters {
    readonly trash_not_requested: boolean
    readonly sections: SavedLogisticSection[]
  }
  /**
   * Write form of {@link SavedLogisticFilters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SavedLogisticFilters.html Online documentation}
   */
  export interface SavedLogisticFiltersWrite {
    readonly trash_not_requested: boolean
    readonly sections: readonly SavedLogisticSectionWrite[]
  }
  /**
   * @see SavedLogisticSectionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SavedLogisticSection.html Online documentation}
   */
  export interface SavedLogisticSection {
    readonly group?: string
    readonly filters?: LogisticFilter[]
    readonly multiplier?: float
    readonly active?: boolean
  }
  /**
   * Write form of {@link SavedLogisticSection}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SavedLogisticSection.html Online documentation}
   */
  export interface SavedLogisticSectionWrite {
    readonly group?: string
    readonly filters?: readonly LogisticFilterWrite[]
    readonly multiplier?: float
    readonly active?: boolean
  }
  /**
   * Localised strings are a way to support translation of in-game text. They offer a language-independent code representation of the text that should be shown to players.
   *
   * It is an array where the first element is the key and the remaining elements are parameters that will be substituted for placeholders in the template designated by the key.
   *
   * The key identifies the string template. For example, `"gui-alert-tooltip.attack"` (for the template `"__1__ objects are being damaged"`; see the file `data/core/locale/en.cfg`).
   *
   * The template can contain placeholders such as `__1__` or `__2__`. These will be replaced by the respective parameter in the LocalisedString. The parameters themselves can be other localised strings, which will be processed recursively in the same fashion. Localised strings can not be recursed deeper than 20 levels and can not have more than 20 parameters.
   *
   * There are two special flags for the localised string, indicated by the key being a particular string. First, if the key is the empty string (`""`), then all parameters will be concatenated (after processing, if any are localised strings themselves). Second, if the key is a question mark (`"?"`), then the first valid parameter will be used. A parameter can be invalid if its name doesn't match any string template. If no parameters are valid, the last one is returned. This is useful to implement a fallback for missing locale templates.
   *
   * Furthermore, when an API function expects a localised string, it will also accept a regular string (i.e. not a table) which will not be translated, as well as a number, boolean or `nil`, which will be converted to their textual representation.
   * @example
   * -- In the English translation, this will print "No ammo"; in the Czech translation, it will print "Bez munice":
   * game.player.print({"description.no-ammo"})
   * -- The 'description.no-ammo' template contains no placeholders, so no further parameters are necessary.
   * @example
   * -- In the English translation, this will print "Durability: 5/9"; in the Japanese one, it will print "耐久度: 5/9":
   * game.player.print({"description.durability", 5, 9})
   * @example
   * -- This will print "hello" in all translations:
   * game.player.print({"", "hello"})
   * @example
   * -- This will print "Iron plate: 60" in the English translation and "Eisenplatte: 60" in the German translation.
   * game.print({"", {"item-name.iron-plate"}, ": ", 60})
   * @example
   * -- As an example of a localised string with fallback, consider this:
   * {"?", {"", {"entity-description.furnace"}, "\n"}, {"item-description.furnace"}, "optional fallback"}
   * -- If 'entity-description.furnace' exists, it is concatenated with "\n" and returned. Otherwise, if 'item-description.furnace'
   * --  exists, it is returned as-is. Otherwise, "optional fallback" is returned. If this value wasn't specified, the
   * --  translation result would be "Unknown key: 'item-description.furnace'".
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LocalisedString.html Online documentation}
   */
  export type LocalisedString = string | number | boolean | LuaObject | nil | [string, ...LocalisedString[]]
  export interface BaseCommand {
    /**
     * Type of command. The remaining fields depend on the value of this field.
     */
    readonly type: defines.command
  }
  /**
   * {@link defines.command.attack} variant of {@link Command}.
   */
  export interface AttackCommand extends BaseCommand {
    readonly type: defines.command.attack
    readonly target: LuaEntity
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
  }
  /**
   * {@link defines.command.go_to_location} variant of {@link Command}.
   */
  export interface GoToLocationCommand extends BaseCommand {
    readonly type: defines.command.go_to_location
    /**
     * The position to path to. Either this or `destination_entity` need to be specified. If both are, `destination_entity` is used.
     */
    readonly destination?: MapPosition
    /**
     * The entity to path to. Either this or `destination` need to be specified. If both are, `destination_entity` is used.
     */
    readonly destination_entity?: LuaEntity
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
    /**
     * Flags that affect pathfinder behavior.
     */
    readonly pathfind_flags?: PathfinderFlags
    /**
     * How close the pathfinder needs to get to its destination (in tiles). Defaults to `3`.
     */
    readonly radius?: double
  }
  export interface GoToLocationCommandWrite extends BaseCommand {
    readonly type: defines.command.go_to_location
    /**
     * The position to path to. Either this or `destination_entity` need to be specified. If both are, `destination_entity` is used.
     */
    readonly destination?: MapPosition | MapPositionArray
    /**
     * The entity to path to. Either this or `destination` need to be specified. If both are, `destination_entity` is used.
     */
    readonly destination_entity?: LuaEntity
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
    /**
     * Flags that affect pathfinder behavior.
     */
    readonly pathfind_flags?: PathfinderFlags
    /**
     * How close the pathfinder needs to get to its destination (in tiles). Defaults to `3`.
     */
    readonly radius?: double
  }
  /**
   * {@link defines.command.compound} variant of {@link Command}.
   */
  export interface CompoundCommand extends BaseCommand {
    readonly type: defines.command.compound
    /**
     * How the commands should be chained together.
     */
    readonly structure_type: defines.compound_command
    /**
     * The sub-commands.
     */
    readonly commands: Command[]
  }
  export interface CompoundCommandWrite extends BaseCommand {
    readonly type: defines.command.compound
    /**
     * How the commands should be chained together.
     */
    readonly structure_type: defines.compound_command
    /**
     * The sub-commands.
     */
    readonly commands: readonly CommandWrite[]
  }
  /**
   * {@link defines.command.group} variant of {@link Command}.
   */
  export interface GroupCommand extends BaseCommand {
    readonly type: defines.command.group
    /**
     * The group whose command to follow.
     */
    readonly group: LuaCommandable
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
    /**
     * Whether the unit will use the group distraction or the commands distraction. Defaults to true.
     */
    readonly use_group_distraction?: boolean
  }
  /**
   * {@link defines.command.attack_area} variant of {@link Command}.
   */
  export interface AttackAreaCommand extends BaseCommand {
    readonly type: defines.command.attack_area
    /**
     * Center of the attack area.
     */
    readonly destination: MapPosition
    /**
     * Radius of the attack area.
     */
    readonly radius: double
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
  }
  export interface AttackAreaCommandWrite extends BaseCommand {
    readonly type: defines.command.attack_area
    /**
     * Center of the attack area.
     */
    readonly destination: MapPosition | MapPositionArray
    /**
     * Radius of the attack area.
     */
    readonly radius: double
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
  }
  /**
   * {@link defines.command.wander} variant of {@link Command}.
   */
  export interface WanderCommand extends BaseCommand {
    readonly type: defines.command.wander
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
    /**
     * Defaults to 10. Does not apply when `wander_in_group` is `true`.
     */
    readonly radius?: double
    /**
     * When commanding a group, defines how the group will wander. When `true`, the units in the group will wander around inside the group's radius, just like gathering biters. When `false`, the units will wander as a group, ie they will all walk together in the same random direction. Default is true for groups. Passing true for a single unit is an error.
     */
    readonly wander_in_group?: boolean
    /**
     * Ticks to wander before successfully completing the command. Default is max uint32, which means wander forever.
     */
    readonly ticks_to_wait?: uint32
  }
  /**
   * {@link defines.command.stop} variant of {@link Command}.
   */
  export interface StopCommand extends BaseCommand {
    readonly type: defines.command.stop
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
    /**
     * Ticks to wander before successfully completing the command. Default is max uint64, which means stop forever.
     */
    readonly ticks_to_wait?: MapTick
  }
  /**
   * {@link defines.command.flee} variant of {@link Command}.
   */
  export interface FleeCommand extends BaseCommand {
    readonly type: defines.command.flee
    /**
     * The entity to flee from
     */
    readonly from: LuaEntity
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
  }
  /**
   * {@link defines.command.build_base} variant of {@link Command}.
   */
  export interface BuildBaseCommand extends BaseCommand {
    readonly type: defines.command.build_base
    /**
     * Where to build the base.
     */
    readonly destination: MapPosition
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
  }
  export interface BuildBaseCommandWrite extends BaseCommand {
    readonly type: defines.command.build_base
    /**
     * Where to build the base.
     */
    readonly destination: MapPosition | MapPositionArray
    /**
     * Defaults to `defines.distraction.by_enemy`.
     */
    readonly distraction?: defines.distraction
  }
  /**
   * Commands can be given to enemies and unit groups.
   *
   * Other attributes may be specified depending on `type`:
   * - {@link defines.command.attack}: {@link AttackCommand}
   * - {@link defines.command.go_to_location}: {@link GoToLocationCommand}
   * - {@link defines.command.compound}: {@link CompoundCommand}
   * - {@link defines.command.group}: {@link GroupCommand}
   * - {@link defines.command.attack_area}: {@link AttackAreaCommand}
   * - {@link defines.command.wander}: {@link WanderCommand}
   * - {@link defines.command.stop}: {@link StopCommand}
   * - {@link defines.command.flee}: {@link FleeCommand}
   * - {@link defines.command.build_base}: {@link BuildBaseCommand}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Command.html Online documentation}
   */
  export type Command =
    | AttackCommand
    | GoToLocationCommand
    | CompoundCommand
    | GroupCommand
    | AttackAreaCommand
    | WanderCommand
    | StopCommand
    | FleeCommand
    | BuildBaseCommand
  /**
   * Write form of {@link Command}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Command.html Online documentation}
   */
  export type CommandWrite =
    | AttackCommand
    | GoToLocationCommandWrite
    | CompoundCommandWrite
    | GroupCommand
    | AttackAreaCommandWrite
    | WanderCommand
    | StopCommand
    | FleeCommand
    | BuildBaseCommandWrite
  /**
   * Common attributes to all variants of {@link GuiArrowSpecification}.
   */
  export interface BaseGuiArrowSpecification {
    readonly margin: uint32
    /**
     * This determines which of the following fields will be required.
     */
    readonly type: GuiArrowType
  }
  /**
   * `"entity"` variant of {@link GuiArrowSpecification}.
   */
  export interface EntityGuiArrowSpecification extends BaseGuiArrowSpecification {
    readonly type: "entity"
    readonly entity: LuaEntity
  }
  /**
   * `"position"` variant of {@link GuiArrowSpecification}.
   */
  export interface PositionGuiArrowSpecification extends BaseGuiArrowSpecification {
    readonly type: "position"
    readonly position: MapPosition | MapPositionArray
  }
  /**
   * `"crafting_queue"` variant of {@link GuiArrowSpecification}.
   */
  export interface CraftingQueueGuiArrowSpecification extends BaseGuiArrowSpecification {
    readonly type: "crafting_queue"
    /**
     * Index in the crafting queue to point to.
     */
    readonly crafting_queueindex: uint32
  }
  /**
   * `"item_stack"` variant of {@link GuiArrowSpecification}.
   */
  export interface ItemStackGuiArrowSpecification extends BaseGuiArrowSpecification {
    readonly type: "item_stack"
    /**
     * Which inventory the stack is in.
     */
    readonly inventory_index: defines.inventory
    /**
     * Which stack to point to.
     */
    readonly item_stack_index: uint32
    readonly source: "player" | "target" | "player-quickbar"
  }
  /**
   * Variants of {@link GuiArrowSpecification} with no additional attributes.
   */
  export interface OtherGuiArrowSpecification extends BaseGuiArrowSpecification {
    readonly type: "nowhere" | "goal" | "entity_info" | "active_window"
  }
  /**
   * Used for specifying where a GUI arrow should point to.
   *
   * Base attributes: {@link BaseGuiArrowSpecification}
   *
   * Other attributes may be specified depending on `type`:
   * - `"entity"`: {@link EntityGuiArrowSpecification}
   * - `"position"`: {@link PositionGuiArrowSpecification}
   * - `"crafting_queue"`: {@link CraftingQueueGuiArrowSpecification}
   * - `"item_stack"`: {@link ItemStackGuiArrowSpecification}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GuiArrowSpecification.html Online documentation}
   */
  export type GuiArrowSpecification =
    | EntityGuiArrowSpecification
    | PositionGuiArrowSpecification
    | CraftingQueueGuiArrowSpecification
    | ItemStackGuiArrowSpecification
    | OtherGuiArrowSpecification
  /**
   * Used by {@link GuiArrowSpecification}.
   *
   * ## Union members
   * - `"nowhere"`: Will remove the arrow entirely.
   * - `"goal"`: Will point to the current goal.
   * - `"entity_info"`
   * - `"active_window"`
   * - `"entity"`
   * - `"position"`
   * - `"crafting_queue"`
   * - `"item_stack"`: Will point to a given item stack in an inventory.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GuiArrowType.html Online documentation}
   */
  export type GuiArrowType =
    "nowhere" | "goal" | "entity_info" | "active_window" | "entity" | "position" | "crafting_queue" | "item_stack"
  /**
   * Reading this always returns the table with the named keys.
   *
   * If this is specified as a three-element array then the array items are x, y and z, in that order.
   * @see Vector3DArray
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Vector3D.html Online documentation}
   */
  export interface Vector3D {
    readonly x: float
    readonly y: float
    readonly z: float
  }
  /**
   * Array form of {@link Vector3D}.
   * @see Vector3D
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Vector3D.html Online documentation}
   */
  export type Vector3DArray = readonly [float, float, float]
  export interface TrainVisualizationConstants {
    readonly not_last_box_color: Color
    readonly last_box_color: Color
    readonly reverse_box_color: Color
    readonly last_reverse_box_color: Color
    readonly box_width: float
    readonly box_length: float
    readonly joint_distance: float
    readonly connection_distance: float
    readonly final_margin: float
    readonly stock_number_scale: float
  }
  export interface TrainPathFinderConstants {
    readonly train_stop_penalty: uint32
    readonly stopped_manually_controlled_train_penalty: uint32
    readonly stopped_manually_controlled_train_without_passenger_penalty: uint32
    readonly signal_reserved_by_circuit_network_penalty: uint32
    readonly train_in_station_penalty: uint32
    readonly train_in_station_with_no_other_valid_stops_in_schedule: uint32
    readonly train_arriving_to_station_penalty: uint32
    readonly train_arriving_to_signal_penalty: uint32
    readonly train_waiting_at_signal_penalty: uint32
    readonly train_waiting_at_signal_tick_multiplier_penalty: float
    readonly train_with_no_path_penalty: uint32
    readonly train_auto_without_schedule_penalty: uint32
  }
  export interface RidingState {
    readonly acceleration: defines.riding.acceleration
    readonly direction: defines.riding.direction
  }
  export interface ColorHintSpecification {
    readonly text: string
    readonly text_color: Color
  }
  /**
   * Does not return the value at runtime.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ColorLookupTable.html Online documentation}
   */
  export type ColorLookupTable = nil
  /**
   * Returns an empty table at runtime.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DaytimeColorLookupTable.html Online documentation}
   */
  export type DaytimeColorLookupTable = "{}"
  export interface ColorFilterData {
    readonly name: string
    readonly localised_name: LocalisedString
    readonly matrix: float[]
  }
  export interface DeviatedValue {
    readonly value: float
    readonly deviation: float
  }
  export interface GhostShimmerConfig {
    readonly tint: Color
    readonly distortion: float
    readonly blend_mode: int32
    readonly visualize_borders: boolean
    readonly proportional_distortion: boolean
    readonly world_uv_modulo: float
    readonly overlay_layers: GhostShimmerOverlayData[]
    readonly distortion_layers: GhostShimmerDistortionData[]
  }
  export interface GhostShimmerOverlayData {
    readonly blend_mode: int32
    readonly shape: int32
    readonly x: float
    readonly y: float
    readonly tint: Color
    readonly cutoff: float
  }
  export interface GhostShimmerDistortionData {
    readonly shape: int32
    readonly intensity: float
    readonly x: float
    readonly y: float
  }
  export interface BuildPreviewTintSet {
    readonly buildable: Color
    readonly buildable_too_far: Color
    readonly ignorable: Color
    readonly not_buildable: Color
  }
  export interface BuildPreviewTints {
    readonly entity: BuildPreviewTintSet
    readonly tile: BuildPreviewTintSet
    readonly entity_chart: BuildPreviewTintSet
    readonly tile_chart: BuildPreviewTintSet
  }
  export interface GhostTintSet {
    readonly ghost_tint: Color
    readonly ghost_delivery_tint: Color
    readonly tile_ghost_tint: Color
    readonly tile_ghost_delivery_tint: Color
    readonly wire_tint: Color
  }
  export interface EquipmentWithQualityCounts {
    /**
     * Name of the equipment prototype.
     */
    readonly name: string
    /**
     * The number of equipment items.
     */
    readonly count: uint32
    /**
     * Name of the equipment's quality prototype.
     */
    readonly quality: string
  }
  export interface ItemToPlace {
    /**
     * Name of the item prototype.
     */
    readonly name: string
    /**
     * The number of items.
     */
    readonly count: ItemCountType
  }
  export interface ItemHealthColorData {
    readonly color: Color
    readonly threshold: float
  }
  export interface SimpleBoundingBox {
    readonly left_top: MapPosition
    readonly right_bottom: MapPosition
  }
  export interface SimulationDefinition {
    readonly planet: LuaSpaceLocationPrototype
    readonly game_view_settings: GameViewSettings
    readonly save: string
    readonly init: string
    readonly update: string
    readonly mods: string[]
    readonly init_update_count: uint32
    readonly length: uint32
    readonly generate_map: boolean
    readonly checkboard: boolean
    readonly hide_health_bars: boolean
    readonly mute_technology_finished_sound: boolean
    readonly mute_alert_sounds: boolean
    readonly volume_modifier?: float
    readonly override_volume?: boolean
    readonly mute_wind_sounds?: boolean
    readonly hide_factoriopedia_gradient?: boolean
  }
  /**
   * @see TrainScheduleWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrainSchedule.html Online documentation}
   */
  export interface TrainSchedule {
    /**
     * Index of the currently active record
     */
    readonly current: uint32
    readonly records: ScheduleRecord[]
  }
  /**
   * Write form of {@link TrainSchedule}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrainSchedule.html Online documentation}
   */
  export interface TrainScheduleWrite {
    /**
     * Index of the currently active record
     */
    readonly current: uint32
    readonly records: readonly ScheduleRecordWrite[]
  }
  /**
   * @see PlatformScheduleWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PlatformSchedule.html Online documentation}
   */
  export interface PlatformSchedule {
    /**
     * Index of the currently active record
     */
    readonly current: uint32
    readonly records: ScheduleRecord[]
  }
  /**
   * Write form of {@link PlatformSchedule}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PlatformSchedule.html Online documentation}
   */
  export interface PlatformScheduleWrite {
    /**
     * Index of the currently active record
     */
    readonly current: uint32
    readonly records: readonly ScheduleRecordWrite[]
  }
  export interface CraterSegment {
    readonly orientation: float
    readonly offset: Vector
  }
  export interface CraterPlacementDefinition {
    readonly minimum_segments_to_place: uint32
    readonly segment_probability: float
    readonly segments: CraterSegment[]
  }
  export interface OrientedCliffPrototypeSet {
    readonly west_to_east: BoundingBox
    readonly north_to_south: BoundingBox
    readonly east_to_west: BoundingBox
    readonly south_to_north: BoundingBox
    readonly west_to_north: BoundingBox
    readonly north_to_east: BoundingBox
    readonly east_to_south: BoundingBox
    readonly south_to_west: BoundingBox
    readonly west_to_south: BoundingBox
    readonly north_to_west: BoundingBox
    readonly east_to_north: BoundingBox
    readonly south_to_east: BoundingBox
    readonly west_to_none: BoundingBox
    readonly none_to_east: BoundingBox
    readonly north_to_none: BoundingBox
    readonly none_to_south: BoundingBox
    readonly east_to_none: BoundingBox
    readonly none_to_west: BoundingBox
    readonly south_to_none: BoundingBox
    readonly none_to_north: BoundingBox
  }
  /**
   * @see ScheduleRecordWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScheduleRecord.html Online documentation}
   */
  export interface ScheduleRecord {
    /**
     * Name of the station.
     */
    readonly station?: string
    readonly rail?: LuaEntity
    /**
     * When a train is allowed to reach rail target from any direction it will be `nil`. If rail has to be reached from specific direction, this value allows to choose the direction. This value corresponds to {@link LuaEntity#connected_rail_direction LuaEntity::connected_rail_direction} of a TrainStop.
     */
    readonly rail_direction?: defines.rail_direction
    /**
     * When reading this will always be present but may be an empty array.
     */
    readonly wait_conditions?: WaitCondition[]
    /**
     * When reading this will always be present. Defaults to `false` when writing.
     */
    readonly temporary?: boolean
    /**
     * When reading this will always be present. Defaults to `false` when writing.
     */
    readonly created_by_interrupt?: boolean
    /**
     * When reading this will always be present. Defaults to `true` when writing.
     */
    readonly allows_unloading?: boolean
  }
  /**
   * Write form of {@link ScheduleRecord}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScheduleRecord.html Online documentation}
   */
  export interface ScheduleRecordWrite {
    /**
     * Name of the station.
     */
    readonly station?: string
    readonly rail?: LuaEntity
    /**
     * When a train is allowed to reach rail target from any direction it will be `nil`. If rail has to be reached from specific direction, this value allows to choose the direction. This value corresponds to {@link LuaEntity#connected_rail_direction LuaEntity::connected_rail_direction} of a TrainStop.
     */
    readonly rail_direction?: defines.rail_direction
    /**
     * When reading this will always be present but may be an empty array.
     */
    readonly wait_conditions?: readonly WaitConditionWrite[]
    /**
     * When reading this will always be present. Defaults to `false` when writing.
     */
    readonly temporary?: boolean
    /**
     * When reading this will always be present. Defaults to `false` when writing.
     */
    readonly created_by_interrupt?: boolean
    /**
     * When reading this will always be present. Defaults to `true` when writing.
     */
    readonly allows_unloading?: boolean
  }
  export interface RailLocation {
    readonly position: MapPosition
    readonly direction: defines.direction
    readonly rail_layer: defines.rail_layer
  }
  export interface EffectValueRange {
    readonly low: EffectValue
    readonly high: EffectValue
  }
  export interface EffectReceiver {
    readonly base_effect: Effect
    readonly uses_module_effects: boolean
    readonly uses_beacon_effects: boolean
    /**
     * Controls whether {@link LuaSurface#global_effect LuaSurface::global_effect} affects this receiver.
     */
    readonly uses_surface_effects: boolean
    /**
     * Controls whether {@link LuaEntity#local_effect LuaEntity::local_effect} affects this receiver.
     */
    readonly uses_local_effects: boolean
    readonly consumption_limits: EffectValueRange
    readonly speed_limits: EffectValueRange
    readonly productivity_limits: EffectValueRange
    readonly pollution_limits: EffectValueRange
    readonly quality_limits: EffectValueRange
  }
  export interface EntityRendererSearchBoxLimits {
    readonly left: uint8
    readonly top: uint8
    readonly right: uint8
    readonly bottom: uint8
  }
  /**
   * A recipe prototype with optional quality specification.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RecipeIDAndQualityIDPair.html Online documentation}
   */
  export interface RecipeIDAndQualityIDPair {
    /**
     * Recipe prototype.
     */
    readonly name: LuaRecipePrototype
    /**
     * Quality prototype.
     */
    readonly quality: LuaQualityPrototype
  }
  export interface ProcessionSet {
    readonly arrival: ProcessionID[]
    readonly departure: ProcessionID[]
  }
  export interface PlayerColorData {
    readonly name: string
    readonly player_color: Color
    readonly chat_color: Color
  }
  export interface CargoHatchDefinition {
    readonly busy_timeout_ticks: uint32
    readonly hatch_opening_ticks: uint32
    readonly cargo_unit_entity_to_spawn: LuaEntityPrototype
    readonly receiving_cargo_units: LuaEntityPrototype[]
  }
  export interface CargoStationParameters {
    readonly prefer_packed_cargo_units: boolean
    readonly is_input_station: boolean
    readonly is_output_station: boolean
    readonly hatch_definitions: CargoHatchDefinition[]
  }
  export interface WorkerRobotOrder {
    /**
     * The type of the order.
     */
    readonly type: defines.robot_order_type
    /**
     * The target of the order.
     */
    readonly target?: LuaEntity
    /**
     * The item to place if relevant.
     */
    readonly item_to_place?: ItemWithQualityCount
    /**
     * The secondary target of the upgrade order.
     */
    readonly secondary_target?: LuaEntity
    /**
     * The cliff explosive for the cliff explode job.
     */
    readonly cliff_explosive_id?: LuaItemPrototype
    /**
     * The target item of the pickup or deliver order.
     */
    readonly target_item?: ItemIDAndQualityIDPair
    /**
     * The target count of the pickup or deliver order.
     */
    readonly target_count?: ItemCountType
  }
  /**
   * A runtime representation of {@link SegmentEngineSpecification}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SegmentEngineSpecification.html Online documentation}
   */
  export interface SegmentEngineSpecification {
    /**
     * All segments (except for the head segment) that compose the body of the segmented unit.
     */
    readonly segments: SegmentSpecification[]
    /**
     * The maximum number of body nodes that a segmented unit instance can have.
     */
    readonly max_body_nodes: uint32
  }
  /**
   * A runtime representation of {@link SegmentSpecification}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SegmentSpecification.html Online documentation}
   */
  export interface SegmentSpecification {
    /**
     * The {@link import("factorio:prototype").SegmentPrototype SegmentPrototype} at this position in the unit.
     */
    readonly segment: LuaEntityPrototype
    /**
     * The distance (in tiles) along the unit's body between this segment's center and the head {@link import("factorio:prototype").SegmentedUnitPrototype SegmentedUnitPrototype}'s center. This value is automatically pre-calculated after the prototype phase.
     */
    readonly distance_from_head: double
  }
  /**
   * A runtime representation of {@link TileBuildabilityRule}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TileBuildabilityRule.html Online documentation}
   */
  export interface TileBuildabilityRule {
    /**
     * The area that this rule applies to.
     */
    readonly area: BoundingBox
    /**
     * The tiles that this rule collides with.
     */
    readonly colliding_tiles: CollisionMask
    /**
     * The tiles that this rule requires to be present.
     */
    readonly required_tiles: CollisionMask
    /**
     * If the entity should be removed upon collision.
     */
    readonly remove_on_collision: boolean
  }
  export interface CustomTooltipField {
    readonly name: LocalisedString
    readonly value: LocalisedString
    readonly quality_header: string
    /**
     * Dictionary of quality name to localised string representing the value.
     */
    readonly quality_values: Record<string, LocalisedString>
    readonly order: uint8
    readonly show_in_factoriopedia: boolean
    readonly show_in_tooltip: boolean
  }
  export interface RuntimeTooltipField {
    readonly id?: uint32
    readonly name: LocalisedString
    readonly value: LocalisedString
    readonly order?: uint8
  }
  export interface ProcessionTimeline {
    readonly duration: MapTick
    readonly special_action_tick: MapTick
    readonly draw_switch_tick: MapTick
    readonly intermezzo_min_duration: MapTick
    readonly intermezzo_max_duration: MapTick
  }
  export interface CloudsEffectProperties {
    readonly scale: float
    readonly clouds_movement_speed_multiplier: float
    readonly shape_warp_strength: float
    readonly shape_warp_weight: float
    readonly opacity_at_day: float
    readonly opacity_at_night: float
    readonly density_at_day: float
    readonly density_at_night: float
    readonly detail_factor_at_day: float
    readonly detail_factor_at_night: float
    readonly shape_factor: float
    readonly detail_exponent: float
    readonly detail_morph_duration: uint32
  }
  export interface FogEffectProperties {
    readonly color1: Color
    readonly color2: Color
    readonly tick_factor: float
  }
  export interface GlobalTintEffectProperties {
    readonly global_intensity: float
    readonly global_scale: float
    readonly zoom_factor: float
    readonly zoom_intensity: float
  }
  export interface SpaceDustEffectProperties {
    readonly animation_speed: float
  }
  export interface PlatformBackdropHeroCloud {
    readonly sprite_index: uint8
    readonly rotation_speed: float
    readonly rotate_with_planet: boolean
    readonly size: Vector
    readonly positions: Vector[]
    readonly starting_frame_offset: uint16
    readonly rotation_deviation: float
    readonly position_deviation: Vector
    readonly projection_style: "none" | "front-only" | "front-and-back" | "front-and-back-inverted"
  }
  export interface PlatformBackdrop {
    readonly position: Vector
    readonly radius: float
    readonly rotation_seconds: float
    readonly planet_axis: Vector
    readonly planet_axis_deviation_amplitude: Vector
    readonly planet_axis_deviation_seconds: Vector
    readonly parallax_strength: Vector
    readonly flight_approach_speed: float
    readonly emission_scales_with_shadow: boolean
    readonly hero_clouds_are_emissive: boolean
    readonly atmosphere_thickness: float
    readonly atmosphere_color: Color
    readonly specular_color: Color
    readonly light_color: Color
    readonly light_direction: Vector3D
    readonly atmosphere_ray_light_color_1: Color
    readonly atmosphere_ray_light_color_2: Color
    readonly surface_normal_intensity: float
    readonly cloud_normal_intensity: float
    readonly specular_intensity: float
    readonly cloudiness: float
    readonly emission_scalar: float
    readonly light_radius: float
    readonly light_intensity_contrast: float
    readonly surface_vertical_offset: float
    readonly cloud_vertical_offset: float
    readonly cloud_flow_intensity: float
    readonly cloud_flow_seconds: float
    readonly cloud_panning_rate: float
    readonly hero_clouds: PlatformBackdropHeroCloud[]
  }
  export interface SurfaceRenderParameters {
    readonly clouds: CloudsEffectProperties
    readonly fog: FogEffectProperties
    readonly terrain_tint_effect: GlobalTintEffectProperties
    readonly space_dust_background: SpaceDustEffectProperties
    readonly space_dust_foreground: SpaceDustEffectProperties
    readonly platform_backdrop: PlatformBackdrop
  }
  export interface StateSteeringSettings {
    /**
     * Not including the radius of the unit.
     */
    readonly radius: double
    readonly separation_factor: double
    readonly separation_force: double
  }
  export interface SteeringSettings {
    readonly stay: StateSteeringSettings
    readonly move: StateSteeringSettings
    /**
     * Used only for special "to look good" purposes (like in trailer).
     */
    readonly force_unit_fuzzy_goto_behavior: boolean
  }
  export interface PrototypeStrafeSettings {
    readonly max_distance: double
    readonly ideal_distance: double
    readonly ideal_distance_tolerance: double
    readonly ideal_distance_variance: double
    readonly ideal_distance_importance: float
    readonly ideal_distance_importance_variance: float
    readonly clockwise_chance: float
    readonly face_target: boolean
  }
  export interface UnitAISettings {
    /**
     * If enabled, units that repeatedly fail to succeed at commands will be destroyed.
     */
    readonly destroy_when_commands_fail: boolean
    /**
     * If enabled, units that have nothing else to do will attempt to return to a spawner.
     */
    readonly allow_try_return_to_spawner: boolean
    /**
     * If enabled, units will try to separate themselves from nearby friendly units.
     */
    readonly do_separation: boolean
    /**
     * Must be between -8 and 8.
     */
    readonly path_resolution_modifier: int8
    readonly strafe_settings?: PrototypeStrafeSettings
    /**
     * The amount of slots in a unit group this unit takes up. For example, a unit with `groupingSize` of 2 will count as 2 normal-sized units when filling up a unit group. Must be greater than 0.
     */
    readonly size_in_group: float
    /**
     * If enabled, the unit is permitted to join attack groups.
     */
    readonly join_attacks: boolean
  }
  export interface SpentFluidSpecification {
    readonly name: string
    readonly amount: double
    readonly temperature: float
  }
  export interface EnemySpawnerAbsorption {
    readonly absolute: double
    readonly proportional: double
  }
  /**
   * A force may be specified in one of three ways.
   *
   * ## Union members
   * - `string`: Name of the force, same as {@link LuaForce#name LuaForce::name}.
   * - {@link uint8}: Index of the force, same as {@link LuaForce#index LuaForce::index}.
   * - {@link LuaForce}: A reference to {@link LuaForce} may be passed directly.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ForceID.html Online documentation}
   */
  export type ForceID = string | uint8 | LuaForce
  /**
   * A fluid may be specified in one of three ways.
   *
   * ## Union members
   * - `string`: The fluid name.
   * - {@link LuaFluidPrototype}: The fluid prototype.
   * - {@link Fluid}: The fluid.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidID.html Online documentation}
   */
  export type FluidID = string | LuaFluidPrototype | Fluid
  /**
   * An entity prototype with optional quality specification. Can be specified in one of four ways.
   *
   * ## Union members
   * - {@link LuaEntity}: The entity. Both prototype and quality of the entity will be used.
   * - {@link LuaEntityPrototype}: The entity prototype. Normal quality will be used.
   * - `string`: The prototype name. Normal quality will be used.
   * - {@link EntityIDAndQualityIDPair}: A table of entity prototype and quality.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityWithQualityID.html Online documentation}
   */
  export type EntityWithQualityID = LuaEntity | LuaEntityPrototype | string | EntityIDAndQualityIDPair
  /**
   * An entity prototype with optional quality specification.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityIDAndQualityIDPair.html Online documentation}
   */
  export interface EntityIDAndQualityIDPair {
    /**
     * Entity prototype.
     */
    readonly name: EntityID
    /**
     * Quality prototype. Normal quality will be used if not specified.
     */
    readonly quality?: QualityID
  }
  /**
   * An item prototype with optional quality specification. Can be specified in one of four ways.
   *
   * ## Union members
   * - {@link LuaItemStack}: The item stack. Both prototype and quality of the item stack will be used.
   * - {@link LuaItemPrototype}: The item prototype. Normal quality will be used.
   * - `string`: The prototype name. Normal quality will be used.
   * - {@link ItemIDAndQualityIDPair}: A table of item prototype and quality.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemWithQualityID.html Online documentation}
   */
  export type ItemWithQualityID = LuaItemStack | LuaItemPrototype | string | ItemIDAndQualityIDPairWrite
  /**
   * An item prototype with optional quality specification.
   * @see ItemIDAndQualityIDPairWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemIDAndQualityIDPair.html Online documentation}
   */
  export interface ItemIDAndQualityIDPair {
    /**
     * Item prototype. Returns `LuaItemPrototype` when read.
     */
    readonly name: LuaItemPrototype
    /**
     * Quality prototype. Normal quality will be used if not specified. Returns `LuaQualityPrototype` when read.
     */
    readonly quality?: LuaQualityPrototype
  }
  /**
   * Write form of {@link ItemIDAndQualityIDPair}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemIDAndQualityIDPair.html Online documentation}
   */
  export interface ItemIDAndQualityIDPairWrite {
    /**
     * Item prototype. Returns `LuaItemPrototype` when read.
     */
    readonly name: ItemID
    /**
     * Quality prototype. Normal quality will be used if not specified. Returns `LuaQualityPrototype` when read.
     */
    readonly quality?: QualityID
  }
  /**
   * An item prototype may be specified in one of four ways.
   *
   * ## Union members
   * - {@link LuaItemPrototype}: Item prototype.
   * - {@link LuaItemStack}: Non empty item stack.
   * - {@link LuaItem}: The item.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemID.html Online documentation}
   */
  export type ItemID = LuaItemPrototype | LuaItemStack | LuaItem | string
  /**
   * An item group may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaItemGroup}: The item group prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemGroupID.html Online documentation}
   */
  export type ItemGroupID = LuaItemGroup | string
  /**
   * An entity prototype may be specified in one of three ways.
   *
   * ## Union members
   * - {@link LuaEntityPrototype}: The entity prototype.
   * - {@link LuaEntity}: The entity.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityID.html Online documentation}
   */
  export type EntityID = LuaEntityPrototype | LuaEntity | string
  /**
   * An technology prototype may be specified in one of three ways.
   *
   * ## Union members
   * - {@link LuaTechnologyPrototype}: The technology prototype.
   * - {@link LuaTechnology}: Instance of the technology.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TechnologyID.html Online documentation}
   */
  export type TechnologyID = LuaTechnologyPrototype | LuaTechnology | string
  /**
   * A particle prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaParticlePrototype}: The particle prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ParticleID.html Online documentation}
   */
  export type ParticleID = LuaParticlePrototype | string
  /**
   * A damage type prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaDamagePrototype}: The damage type prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DamageTypeID.html Online documentation}
   */
  export type DamageTypeID = LuaDamagePrototype | string
  /**
   * A trivial smoke prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaTrivialSmokePrototype}: The trivial smoke prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrivialSmokeID.html Online documentation}
   */
  export type TrivialSmokeID = LuaTrivialSmokePrototype | string
  /**
   * The text is aligned so that the target position is at the given side of the text.
   *
   * For example, `"right"` aligned text means the right side of the text is at the target position. Or in other words, the target is on the right of the text.
   *
   * ## Union members
   * - `"left"`
   * - `"right"`
   * - `"center"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TextAlign.html Online documentation}
   */
  export type TextAlign = "left" | "right" | "center"
  /**
   * The text is aligned so that the target position is at the given side of the text.
   *
   * For example, `"top"` aligned text means the top of the text is at the target position. Or in other words, the target is at the top of the text.
   *
   * ## Union members
   * - `"top"`
   * - `"middle"`
   * - `"baseline"`
   * - `"bottom"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/VerticalTextAlign.html Online documentation}
   */
  export type VerticalTextAlign = "top" | "middle" | "baseline" | "bottom"
  /**
   * A quality prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaQualityPrototype}: The quality prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/QualityID.html Online documentation}
   */
  export type QualityID = LuaQualityPrototype | string
  /**
   * A recipe category may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaRecipeCategoryPrototype}: By recipe category prototype.
   * - `string`: By name of the recipe category prototype.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RecipeCategoryID.html Online documentation}
   */
  export type RecipeCategoryID = LuaRecipeCategoryPrototype | string
  /**
   * A recipe may be specified in one of three ways.
   *
   * ## Union members
   * - {@link LuaRecipePrototype}: By recipe prototype.
   * - {@link LuaRecipe}: By instance of recipe.
   * - `string`: By name of the recipe prototype.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RecipeID.html Online documentation}
   */
  export type RecipeID = LuaRecipePrototype | LuaRecipe | string
  /**
   * A tile may be specified in one of three ways.
   *
   * ## Union members
   * - {@link LuaTilePrototype}: By tile prototype.
   * - {@link LuaTile}: By instance of tile.
   * - `string`: By name of the tile prototype.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TileID.html Online documentation}
   */
  export type TileID = LuaTilePrototype | LuaTile | string
  export interface Fluid {
    /**
     * Fluid prototype name of the fluid.
     */
    readonly name: string
    /**
     * Amount of the fluid.
     */
    readonly amount: double
    /**
     * The temperature. When reading this field will always be present. It is not necessary to specify it when writing, however. When not specified, the fluid will be set to the fluid's default temperature as specified in the fluid's prototype.
     */
    readonly temperature?: float
  }
  /**
   * An equipment prototype may be specified in one of three ways.
   *
   * ## Union members
   * - {@link LuaEquipmentPrototype}: The equipment prototype.
   * - {@link LuaEquipment}: The equipment.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentID.html Online documentation}
   */
  export type EquipmentID = LuaEquipmentPrototype | LuaEquipment | string
  /**
   * An equipment prototype with optional quality specification.
   *
   * ## Union members
   * - {@link LuaEquipmentPrototype}: The equipment prototype. Normal quality will be used.
   * - {@link LuaEquipment}: The equipment. Both prototype and quality of the provided equipment will be used.
   * - `string`: The prototype name. Normal quality will be used.
   * - {@link EquipmentIDAndQualityIDPair}: A table of equipment prototype and quality.
   * @see EquipmentWithQualityIDWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentWithQualityID.html Online documentation}
   */
  export type EquipmentWithQualityID = LuaEquipmentPrototype | LuaEquipment | string | EquipmentIDAndQualityIDPair
  /**
   * Write form of {@link EquipmentWithQualityID}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentWithQualityID.html Online documentation}
   */
  export type EquipmentWithQualityIDWrite =
    LuaEquipmentPrototype | LuaEquipment | string | EquipmentIDAndQualityIDPairWrite
  /**
   * An equipment prototype with optional quality specification.
   * @see EquipmentIDAndQualityIDPairWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentIDAndQualityIDPair.html Online documentation}
   */
  export interface EquipmentIDAndQualityIDPair {
    /**
     * Equipment prototype.
     */
    readonly name: LuaEquipmentPrototype
    /**
     * Quality prototype. Normal quality will be used if not specified.
     */
    readonly quality?: LuaQualityPrototype
  }
  /**
   * Write form of {@link EquipmentIDAndQualityIDPair}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentIDAndQualityIDPair.html Online documentation}
   */
  export interface EquipmentIDAndQualityIDPairWrite {
    /**
     * Equipment prototype.
     */
    readonly name: EquipmentID
    /**
     * Quality prototype. Normal quality will be used if not specified.
     */
    readonly quality?: QualityID
  }
  export interface PathfinderFlags {
    /**
     * Allows pathing through friendly entities. Defaults to `false`.
     */
    readonly allow_destroy_friendly_entities?: boolean
    /**
     * Allows the pathfinder to path through entities of the same force. Defaults to `false`.
     */
    readonly allow_paths_through_own_entities?: boolean
    /**
     * Enables path caching. This can be more efficient, but might fail to respond to changes in the environment. Defaults to `true`.
     */
    readonly cache?: boolean
    /**
     * Makes the pathfinder try to path in straight lines. Defaults to `false`.
     */
    readonly prefer_straight_paths?: boolean
    /**
     * Sets lower priority on the path request, meaning it might take longer to find a path at the expense of speeding up others. Defaults to `false`.
     */
    readonly low_priority?: boolean
    /**
     * Makes the pathfinder not break in the middle of processing this pathfind, no matter how much work is needed. Defaults to `false`.
     */
    readonly no_break?: boolean
  }
  /**
   * Two positions, specifying the top-left and bottom-right corner of the box respectively. Like with {@link MapPosition}, the names of the members may be omitted. When read from the game, the third member `orientation` is present if it is non-zero.
   * @see BoundingBoxArray
   * @example
   * -- Explicit definition
   * {left_top = {x = -2, y = -3}, right_bottom = {x = 5, y = 8}}
   * @example
   * -- Shorthand
   * {{-2, -3}, {5, 8}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BoundingBox.html Online documentation}
   */
  export interface BoundingBox {
    readonly left_top: MapPosition
    readonly right_bottom: MapPosition
    readonly orientation?: RealOrientation
  }
  /**
   * Array form of {@link BoundingBox}.
   * @see BoundingBox
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BoundingBox.html Online documentation}
   */
  export type BoundingBoxArray = readonly [MapPosition | MapPositionArray, MapPosition | MapPositionArray]
  export interface BoundingBoxWrite {
    readonly left_top: (MapPosition | MapPositionArray) | MapPositionArray
    readonly right_bottom: (MapPosition | MapPositionArray) | MapPositionArray
    readonly orientation?: RealOrientation
  }
  export interface PlaySoundSpecification {
    /**
     * The sound to play.
     */
    readonly path: SoundPath
    /**
     * Where the sound should be played. If not given, it's played globally on the player's controller's surface.
     */
    readonly position?: MapPosition | MapPositionArray
    /**
     * The volume of the sound to play. Must be between 0 and 1 inclusive.
     */
    readonly volume_modifier?: double
    /**
     * The volume mixer to play the sound through. Defaults to the default mixer for the given sound type.
     */
    readonly override_sound_type?: SoundType
  }
  export interface PlayMusicSpecification {
    /**
     * The name of ambient sound to play.
     */
    readonly name: string
    /**
     * Skip the natural pause between music tracks. If there is currently a track playing, this has no effect. Defaults to `false`.
     */
    readonly skip_natural_pause?: boolean
    /**
     * Don't transition from this music track on surface change. Defaults to `false`.
     */
    readonly dont_transition_from?: boolean
    /**
     * Number of ticks for the music transition delay.
     */
    readonly delay_duration?: uint32
    /**
     * Number of ticks for the music transition fade out.
     */
    readonly fade_out_duration?: uint32
    /**
     * Number of ticks for the music transition pause.
     */
    readonly pause_duration?: uint32
    /**
     * Number of ticks for the music transition fade in.
     */
    readonly fade_in_duration?: uint32
  }
  /**
   * A surface may be specified in one of three ways.
   *
   * ## Union members
   * - SurfaceIndex: It will be the index of the surface. `nauvis` has index `1`, the first surface-created surface will have index `2` and so on.
   * - `string`: It will be the surface name. E.g. `"nauvis"`.
   * - {@link LuaSurface}: A reference to {@link LuaSurface} may be passed directly.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SurfaceIdentification.html Online documentation}
   */
  export type SurfaceIdentification = SurfaceIndex | string | LuaSurface
  /**
   * A player may be specified in one of three ways.
   *
   * ## Union members
   * - PlayerIndex: The player index.
   * - `string`: The player name.
   * - {@link LuaPlayer}: A reference to {@link LuaPlayer} may be passed directly.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PlayerIdentification.html Online documentation}
   */
  export type PlayerIdentification = PlayerIndex | string | LuaPlayer
  /**
   * Set of forces. Can be specified in one of two ways.
   *
   * ## Union members
   * - {@link ForceID}[]: Array of many forces.
   * - {@link ForceID}: A single force.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ForceSet.html Online documentation}
   */
  export type ForceSet = readonly ForceID[] | ForceID
  /**
   * A decorative prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaDecorativePrototype}: The decorative prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DecorativeID.html Online documentation}
   */
  export type DecorativeID = LuaDecorativePrototype | string
  /**
   * An asteroid chunk prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaAsteroidChunkPrototype}: The asteroid chunk prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AsteroidChunkID.html Online documentation}
   */
  export type AsteroidChunkID = LuaAsteroidChunkPrototype | string
  /**
   * A space connection prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaSpaceConnectionPrototype}: The space connection prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpaceConnectionID.html Online documentation}
   */
  export type SpaceConnectionID = LuaSpaceConnectionPrototype | string
  /**
   * A space location prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaSpaceLocationPrototype}: The space location prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpaceLocationID.html Online documentation}
   */
  export type SpaceLocationID = LuaSpaceLocationPrototype | string
  /**
   * A signal filter may be specified in two ways, either as a string which is a virtual signal name or item prototype name or as a table.
   *
   * When the LogisticFilter that this is used in has a non-zero `min` value then `comparator` must be `"="` (the default when writing) and `quality` is mandatory.
   * @see SignalFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SignalFilter.html Online documentation}
   */
  export type SignalFilter =
    | {
        /**
         * The type of the signal filter. If not provided, and `name` is the name of a {@link SignalIDType}-type prototype, its type is used. Defaults to `"item"` otherwise.
         */
        readonly type?: SignalIDType
        /**
         * Name of the signal.
         */
        readonly name: string
        /**
         * The prototype name of the signal's quality. `nil` for any quality. Mandatory if the LogisticFilter that this SignalFilter is being used in has a non-zero `min` value.
         */
        readonly quality?: LuaQualityPrototype
        /**
         * The comparator for quality. When reading, this will be `nil` for any quality. When writing it defaults to `"="`.
         */
        readonly comparator?: ComparatorStringRead
      }
    | string
  /**
   * Write form of {@link SignalFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SignalFilter.html Online documentation}
   */
  export type SignalFilterWrite =
    | {
        /**
         * The type of the signal filter. If not provided, and `name` is the name of a {@link SignalIDType}-type prototype, its type is used. Defaults to `"item"` otherwise.
         */
        readonly type?: SignalIDType
        /**
         * Name of the signal.
         */
        readonly name: string
        /**
         * The prototype name of the signal's quality. `nil` for any quality. Mandatory if the LogisticFilter that this SignalFilter is being used in has a non-zero `min` value.
         */
        readonly quality?: QualityID
        /**
         * The comparator for quality. When reading, this will be `nil` for any quality. When writing it defaults to `"="`.
         */
        readonly comparator?: ComparatorString
      }
    | string
  /**
   * @see LogisticFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticFilter.html Online documentation}
   */
  export interface LogisticFilter {
    /**
     * The item filter to put into the slot.
     */
    readonly value?: SignalFilter
    /**
     * The minimum amount to satisfy. If `min` is non-zero, and `value` is present, then the quality condition inside `value` does not allow quality ranges.
     */
    readonly min?: int32
    /**
     * The maximum amount to keep in inventory. `nil` for infinite.
     */
    readonly max?: ItemCountType
    /**
     * The minimum count that will be delivered to a space platform. `nil` if unchanged from the default.
     */
    readonly minimum_delivery_count?: ItemCountType
    /**
     * The space location to import from.
     */
    readonly import_from?: LuaSpaceLocationPrototype
    /**
     * From which sources items should be requested for space platforms. Defaults to `"planet"`.
     */
    readonly request_from?: RequestFromLocation
  }
  /**
   * Write form of {@link LogisticFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticFilter.html Online documentation}
   */
  export interface LogisticFilterWrite {
    /**
     * The item filter to put into the slot.
     */
    readonly value?: SignalFilterWrite
    /**
     * The minimum amount to satisfy. If `min` is non-zero, and `value` is present, then the quality condition inside `value` does not allow quality ranges.
     */
    readonly min?: int32
    /**
     * The maximum amount to keep in inventory. `nil` for infinite.
     */
    readonly max?: ItemCountType
    /**
     * The minimum count that will be delivered to a space platform. `nil` if unchanged from the default.
     */
    readonly minimum_delivery_count?: ItemCountType
    /**
     * The space location to import from.
     */
    readonly import_from?: SpaceLocationID
    /**
     * From which sources items should be requested for space platforms. Defaults to `"planet"`.
     */
    readonly request_from?: RequestFromLocation
  }
  export interface AlertFilter {
    readonly entity?: LuaEntity
    readonly prototype?: EntityID
    readonly position?: MapPosition | MapPositionArray
    readonly type?: defines.alert_type
    readonly surface?: SurfaceIdentification
    readonly icon?: SignalIDWrite
    readonly message?: LocalisedString
  }
  export interface WireConnection {
    readonly target: LuaWireConnector
    /**
     * Defaults to `defines.wire_origin.player`.
     */
    readonly origin?: defines.wire_origin
  }
  export interface PrintSettings {
    /**
     * Color of the message to print. Defaults to white.
     */
    readonly color?: Color | ColorArray
    /**
     * If a sound should be emitted for this message. Defaults to `defines.print_sound.use_player_settings`.
     */
    readonly sound?: defines.print_sound
    /**
     * Condition when to skip adding message. Defaults to `defines.print_skip.if_redundant`.
     */
    readonly skip?: defines.print_skip
    /**
     * The sound to play. If not given, {@link import("factorio:prototype").UtilitySounds#console_message UtilitySounds::console_message} will be used instead.
     */
    readonly sound_path?: SoundPath
    /**
     * The volume of the sound to play. Must be between 0 and 1 inclusive. Defaults to 1.
     */
    readonly volume_modifier?: float
    /**
     * If set to false, message will not be part of game state and will disappear from output console after save-load. Defaults to `true`.
     */
    readonly game_state?: boolean
  }
  /**
   * Surface property prototype may be specified in one of two ways.
   *
   * ## Union members
   * - {@link LuaSurfacePropertyPrototype}: The surface property prototype.
   * - `string`: The prototype name.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SurfacePropertyID.html Online documentation}
   */
  export type SurfacePropertyID = LuaSurfacePropertyPrototype | string
  /**
   * When writing it is possible to give LuaEntity or MapPosition directly. However, reading always returns the full ScriptRenderTargetTable.
   *
   * The full ScriptRenderTargetTable allows specifying cursor targets and an offset for entity targets.
   *
   * If an entity target of an object (except its `orientation_target`) is destroyed or changes surface, then the object is also destroyed.
   * @see ScriptRenderTargetWrite
   * @example
   * target = some_lua_entity
   * @example
   * target = {1, 4}
   * @example
   * target = {type = "entity", entity = another_lua_entity, offset = {-0.5, 1}}
   * @example
   * target = {type = "position", position = {2.5, 3}}
   * @example
   * target = {type = "cursor", offset = {6, 7}}
   * @example
   * target = {type = "build-cursor", offset = {3.2, -4.5}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptRenderTarget.html Online documentation}
   */
  export type ScriptRenderTarget = LuaEntity | MapPosition | ScriptRenderTargetTable
  /**
   * Write form of {@link ScriptRenderTarget}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptRenderTarget.html Online documentation}
   */
  export type ScriptRenderTargetWrite = LuaEntity | (MapPosition | MapPositionArray) | ScriptRenderTargetTableWrite
  /**
   * If an entity target of an object (except its `orientation_target`) is destroyed or changes surface, then the object is also destroyed.
   *
   * Targets of type `"cursor"` draw at the position of the player's cursor.
   *
   * Targets of type `"build-cursor"` draw at the position of the player's build cursor, including snapping to the build position. The offset is rotated by the entity's direction and mirrored if the entity to be built is mirrored. Recommended to be combined with {@link ScriptRenderMode#build-cursor ScriptRenderMode::build-cursor}.
   * @see ScriptRenderTargetTableWrite
   * @example
   * {type = "entity", entity = some_lua_entity, offset = {-0.5, 1}}
   * @example
   * {entity = some_lua_entity, offset = {-0.5, 1}} -- same target as previous example
   * @example
   * {type = "position", position = {2.5, 3}}
   * @example
   * {position = {2.5, 3}} -- same target as previous example
   * @example
   * {type = "cursor", offset = {6, 7}}
   * @example
   * {type = "build-cursor", offset = {3.2, -4.5}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptRenderTargetTable.html Online documentation}
   */
  export interface ScriptRenderTargetTable {
    /**
     * Defaults to `"entity"` if `entity` is given. Defaults to `"position"` if `position` is given.
     */
    readonly type?: "entity" | "position" | "cursor" | "build-cursor"
    /**
     * Only used, and mandatory if `type` is `entity`.
     */
    readonly entity?: LuaEntity
    /**
     * Only used if `type` is `entity`, `cursor` or `build-cursor`. Defaults to `{0, 0}`.
     */
    readonly offset?: Vector
    /**
     * Only used, and mandatory if `type` is `position`.
     */
    readonly position?: MapPosition
  }
  /**
   * Write form of {@link ScriptRenderTargetTable}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptRenderTargetTable.html Online documentation}
   */
  export interface ScriptRenderTargetTableWrite {
    /**
     * Defaults to `"entity"` if `entity` is given. Defaults to `"position"` if `position` is given.
     */
    readonly type?: "entity" | "position" | "cursor" | "build-cursor"
    /**
     * Only used, and mandatory if `type` is `entity`.
     */
    readonly entity?: LuaEntity
    /**
     * Only used if `type` is `entity`, `cursor` or `build-cursor`. Defaults to `{0, 0}`.
     */
    readonly offset?: Vector | VectorTable
    /**
     * Only used, and mandatory if `type` is `position`.
     */
    readonly position?: MapPosition | MapPositionArray
  }
  /**
   * An item may be specified in one of three ways.
   *
   * ## Union members
   * - `string`: The name of the item, which represents a full stack of that item.
   * - {@link ItemStackDefinition}: The detailed definition of an item stack.
   * - {@link LuaItemStack}
   * @example
   * -- All of these lines specify an item stack of one iron plate
   * {name="iron-plate"}
   * {name="iron-plate", count=1}
   * {name="iron-plate", count=1, quality="normal"}
   * @example
   * -- This is a stack of 47 copper plates
   * {name="copper-plate", count=47}
   * @example
   * --These are both full stacks of iron plates (for iron-plate, a full stack is 100 plates)
   * "iron-plate"
   * {name="iron-plate", count=100}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemStackIdentification.html Online documentation}
   */
  export type ItemStackIdentification = string | ItemStackDefinition | LuaItemStack
  /**
   * An item filter may be specified in two ways, either as a string which is a quality prototype name or as a table.
   * @see QualityConditionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/QualityCondition.html Online documentation}
   */
  export type QualityCondition =
    | {
        /**
         * The prototype name of the quality.
         */
        readonly quality?: string
        /**
         * The comparator for quality.
         */
        readonly comparator?: ComparatorStringRead
      }
    | string
  /**
   * Write form of {@link QualityCondition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/QualityCondition.html Online documentation}
   */
  export type QualityConditionWrite =
    | {
        /**
         * The prototype name of the quality.
         */
        readonly quality?: string
        /**
         * The comparator for quality.
         */
        readonly comparator?: ComparatorString
      }
    | string
  /**
   * The destination of a cargo pod.
   * @see CargoDestinationWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CargoDestination.html Online documentation}
   */
  export interface CargoDestination {
    /**
     * The type of destination.
     */
    readonly type: defines.cargo_destination
    /**
     * Only used if `type` is {@link defines.cargo_destination.station station}. Must be entity of type `cargo-landing-pad` or `space-platform-hub`.
     */
    readonly station?: LuaEntity
    /**
     * Only used if `type` is {@link defines.cargo_destination.station station}. Must be connected to the station and not reserved.
     */
    readonly hatch?: LuaCargoHatch
    /**
     * Only used if `type` is {@link defines.cargo_destination.station station} or {@link defines.cargo_destination.surface surface}. If true, items with {@link import("factorio:prototype").ItemPrototype#rocket_launch_products rocket_launch_products} defined will be transformed into their products before starting descent. Defaults to `false`.
     */
    readonly transform_launch_products?: boolean
    /**
     * Only used if `type` is {@link defines.cargo_destination.surface surface}.
     */
    readonly surface?: LuaSurface
    /**
     * Only used if `type` is {@link defines.cargo_destination.surface surface}. Determines the position on the surface to land near. If not provided, cargo pod will switch destination type from {@link defines.cargo_destination.surface surface} to {@link defines.cargo_destination.station station} before starting descent if there is a station available, and will land at {0, 0} if there is no station available.
     */
    readonly position?: MapPosition
    /**
     * Only used if `type` is {@link defines.cargo_destination.surface surface} and `position` is specified. Determines whether to land at `position` exactly or at a random location nearby. Defaults to `false`.
     */
    readonly land_at_exact_position?: boolean
    /**
     * Only used if `type` is {@link defines.cargo_destination.space_platform space_platform}. Only used for sending space platform starter packs to a platform that is waiting for a starter pack.
     */
    readonly space_platform?: LuaSpacePlatform
  }
  /**
   * Write form of {@link CargoDestination}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CargoDestination.html Online documentation}
   */
  export interface CargoDestinationWrite {
    /**
     * The type of destination.
     */
    readonly type: defines.cargo_destination
    /**
     * Only used if `type` is {@link defines.cargo_destination.station station}. Must be entity of type `cargo-landing-pad` or `space-platform-hub`.
     */
    readonly station?: LuaEntity
    /**
     * Only used if `type` is {@link defines.cargo_destination.station station}. Must be connected to the station and not reserved.
     */
    readonly hatch?: LuaCargoHatch
    /**
     * Only used if `type` is {@link defines.cargo_destination.station station} or {@link defines.cargo_destination.surface surface}. If true, items with {@link import("factorio:prototype").ItemPrototype#rocket_launch_products rocket_launch_products} defined will be transformed into their products before starting descent. Defaults to `false`.
     */
    readonly transform_launch_products?: boolean
    /**
     * Only used if `type` is {@link defines.cargo_destination.surface surface}.
     */
    readonly surface?: SurfaceIdentification
    /**
     * Only used if `type` is {@link defines.cargo_destination.surface surface}. Determines the position on the surface to land near. If not provided, cargo pod will switch destination type from {@link defines.cargo_destination.surface surface} to {@link defines.cargo_destination.station station} before starting descent if there is a station available, and will land at {0, 0} if there is no station available.
     */
    readonly position?: MapPosition | MapPositionArray
    /**
     * Only used if `type` is {@link defines.cargo_destination.surface surface} and `position` is specified. Determines whether to land at `position` exactly or at a random location nearby. Defaults to `false`.
     */
    readonly land_at_exact_position?: boolean
    /**
     * Only used if `type` is {@link defines.cargo_destination.space_platform space_platform}. Only used for sending space platform starter packs to a platform that is waiting for a starter pack.
     */
    readonly space_platform?: LuaSpacePlatform
  }
  export interface ScheduleRecordPosition {
    /**
     * The schedule index
     */
    readonly schedule_index?: uint32
    /**
     * The interrupt index
     */
    readonly interrupt_index?: uint32
  }
  /**
   * A set of limitations for the player zoom level.
   * @example
   * {
   *   closest = { zoom = 4 },
   *   furthest = { zoom = 1 / 16 },
   *   furthest_game_view = { distance = 200, max_distance = 400 }
   * }
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ZoomLimits.html Online documentation}
   */
  export interface ZoomLimits {
    /**
     * The closest zoom level that the player's current controller can have. If not defined when overwriting {@link LuaPlayer#zoom_limits LuaPlayer::zoom_limits}, then the default value for the current controller as defined by the engine will be used instead. When reading from {@link LuaPlayer#zoom_limits LuaPlayer::zoom_limits}, this field will contain the value previously set by a script or the default value defined by the engine.
     */
    readonly closest?: ZoomSpecification
    /**
     * The furthest zoom level that the player's current controller can have. If for any reason the `furthest` limit is closer than `closest`, then the player's zoom will be locked to the closer of the two values. If not defined when overwriting {@link LuaPlayer#zoom_limits LuaPlayer::zoom_limits}, then the default value for the current controller as defined by the engine will be used instead. When reading from {@link LuaPlayer#zoom_limits LuaPlayer::zoom_limits}, this field will contain the value previously set by a script or the default value defined by the engine.
     */
    readonly furthest?: ZoomSpecification
    /**
     * The furthest zoom level at which the engine will render the game view. Zoom levels further than this limit will render using chart (map) view. Set this to the same value as `furthest` to force the game view at all zoom levels. Set this to some value closer than `closest` to force chart view at all zoom levels. If not defined when overwriting {@link LuaPlayer#zoom_limits LuaPlayer::zoom_limits}, then the default value for the current controller as defined by the engine will be used instead. When reading from {@link LuaPlayer#zoom_limits LuaPlayer::zoom_limits}, this field will contain the value previously set by a script or the default value defined by the engine.
     */
    readonly furthest_game_view?: ZoomSpecification
  }
  /**
   * A table specifying a fixed or dynamically-computed zoom level using one of the supported methods. Used by {@link ZoomLimits}.
   *
   * Method 1 only uses the `zoom` field. The zoom level is fixed and will not change at runtime. Directly correlates to the perceived size of objects in the game world.
   *
   * Method 2 only uses `distance` and optionally `max_distance`. The zoom level is computed dynamically based on the player's window dimensions and aspect ratio. This method is ideal for limiting how far the player can see.
   *
   * If there is ambiguity in which method should be used (i.e. both `zoom` and `distance` fields are provided), an error will be thrown during parsing.
   * @example
   * -- Method 1: Specify a fixed zoom level.
   * { zoom = 3.0 }
   *
   * -- Method 2: Specify a dynamic zoom level based on the window dimensions.
   * { distance = 200, max_distance = 500 }
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ZoomSpecification.html Online documentation}
   */
  export interface ZoomSpecification {
    /**
     * A fixed zoom level. Must be a positive value. 1.0 is the default zoom level. Mutually exclusive with `distance`.
     */
    readonly zoom?: double
    /**
     * The number of game tiles across the horizontal axis at the game's default 16:9 aspect ratio. Must be a positive number. This specification is designed to comfortably accommodate displays with extreme aspect ratios such as ultra-wide monitors. The exact zoom level is calculated dynamically as follows. For aspect ratios between 16:9 and 9:16, the zoom level is computed so that `distance` number of tiles are visible along the game window's longer axis. For aspect ratios between 16:9 and 1:1, this is the window's width. For aspect ratios between 1:1 and 9:16, this is the window's height. For aspect ratios greater than 16:9 or smaller than 9:16, then the zoom level is actually computed so that `distance * 9 / 16` number of tiles are visible along the game window's shorter axis. So for aspect ratios greater than 16:9, this is the window's height. For aspect ratios smaller than 9:16, this is the window's height. Mutually exclusive with `zoom`. Used with `max_distance`.
     */
    readonly distance?: double
    /**
     * The absolute maximum number of game tiles permitted along the window's longest axis, setting a hard limit on how far a player can see by simply manipulating the game window. Must be a positive number. Values greater than the default may allow players to see un-generated chunks while exploring. The "closest" zoom level calculated from `distance` and `max_distance` is always used. Optionally used with `distance`. Defaults to `500`.
     */
    readonly max_distance?: double
  }
  /**
   * ## Union members
   * - `"game"`: Draw the object in the game world.
   * - `"chart"`: Draw the object on the map.
   * - `"build-cursor"`: Draw the object only when the player holds a buildable item trying to build an entity.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptRenderMode.html Online documentation}
   */
  export type ScriptRenderMode = "game" | "chart" | "build-cursor"
  /**
   * ## Union members
   * - `"occluder"`: Draw as a regular sprite which occludes light under it if this option is enabled in graphics settings.
   * - `"light"`: Draw as light.
   * - `"glow"`: Draw as both occluder and light at once to make the sprite visible during the day and glow at night.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptSpriteLightMode.html Online documentation}
   */
  export type ScriptSpriteLightMode = "occluder" | "light" | "glow"
  /**
   * Assumes premultiplied alpha where applicable.
   *
   * ## Union members
   * - `"rgba8888"`: 4 bytes per pixel.
   * - `"bgr565"`: 2 bytes per pixel, same as {@link LuaForce#get_chunk_chart LuaForce::get_chunk_chart}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptBitmapFormat.html Online documentation}
   */
  export type ScriptBitmapFormat = "rgba8888" | "bgr565"
  /**
   * An event name may be specified in one of four ways.
   *
   * ## Union members
   * - {@link LuaCustomEventPrototype}: Custom event prototype.
   * - {@link LuaCustomInputPrototype}: Custom input prototype.
   * - {@link defines.events}: Event identifier.
   * - `string`: Name of a built-in event, custom event prototype or custom input prototype.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEventType.html Online documentation}
   */
  export type LuaEventType = LuaCustomEventPrototype | LuaCustomInputPrototype | defines.events | string | EventId<any>
  export interface UnlockableID {
    readonly type: UnlockableIDType
    /**
     * Name of a prototype as defined by `type`. Only used if the type is one of `"space-location"`, `"recipe"`, `"quality"`, `"item"`, `"entity"`, `"fluid"`, `"asteroid-chunk"`, `"tile"`, `"ammo-category"`
     */
    readonly name?:
      | "space-location"
      | "recipe"
      | "quality"
      | "item"
      | "entity"
      | "fluid"
      | "asteroid-chunk"
      | "tile"
      | "ammo-category"
  }
  /**
   * ## Union members
   * - `"space-location"`
   * - `"recipe"`
   * - `"quality"`
   * - `"item"`
   * - `"entity"`
   * - `"fluid"`
   * - `"asteroid-chunk"`
   * - `"tile"`
   * - `"ammo-category"`
   * - `"mining-with-fluid"`
   * - `"space-platform-unlocked"`
   * - `"space-platforms-buildable"`
   * - `"space-platform-travel"`
   * - `"asteroid-collectors"`
   * - `"silo-unlocked"`
   * - `"starter-packs-available"`
   * - `"thrusters-available"`
   * - `"capture-robots-available"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/UnlockableIDType.html Online documentation}
   */
  export type UnlockableIDType =
    | "space-location"
    | "recipe"
    | "quality"
    | "item"
    | "entity"
    | "fluid"
    | "asteroid-chunk"
    | "tile"
    | "ammo-category"
    | "mining-with-fluid"
    | "space-platform-unlocked"
    | "space-platforms-buildable"
    | "space-platform-travel"
    | "asteroid-collectors"
    | "silo-unlocked"
    | "starter-packs-available"
    | "thrusters-available"
    | "capture-robots-available"
  /**
   * ## Union members
   * - `"planet"`
   * - `"platforms"`
   * - `"all"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RequestFromLocation.html Online documentation}
   */
  export type RequestFromLocation = "planet" | "platforms" | "all"
  /**
   * ## Union members
   * - `"never"`
   * - `"has-unit"`
   * - `"always"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TerritoryVisibilityCondition.html Online documentation}
   */
  export type TerritoryVisibilityCondition = "never" | "has-unit" | "always"
  /**
   * Coordinates of a tile on a {@link LuaSurface} where each integer `x`/`y` represents a different tile. This uses the same format as {@link MapPosition}, except it rounds any non-integer `x`/`y` down to whole numbers. It can be specified either with or without explicit keys.
   * @see TilePositionArray
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TilePosition.html Online documentation}
   */
  export interface TilePosition {
    readonly x: int32
    readonly y: int32
  }
  /**
   * Array form of {@link TilePosition}.
   * @see TilePosition
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TilePosition.html Online documentation}
   */
  export type TilePositionArray = readonly [int32, int32]
  /**
   * The smooth orientation. It is a `float` in the range `[0, 1)` that covers a full circle, starting at the top and going clockwise.
   *
   * This means a value of `0` indicates "north", a value of `0.5` indicates "south". For example then, a value of `0.625` would indicate "south-west", and a value of `0.875` would indicate "north-west".
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RealOrientation.html Online documentation}
   */
  export type RealOrientation = float
  export interface MapLocation {
    readonly position: MapLocation
    readonly direction: defines.direction
  }
  /**
   * Coordinates on a surface, for example of an entity. MapPositions may be specified either as a dictionary with `x`, `y` as keys, or simply as an array with two elements. When reading this is always a dictionary.
   *
   * The coordinates are saved as a fixed-size 32 bit integer, with 8 bits reserved for decimal precision, meaning the smallest value step is `1/2^8 = 0.00390625` tiles.
   * @see MapPositionArray
   * @example
   * -- Explicit definition
   * {x = 5.5, y = 2}
   * {y = 2.25, x = 5.125}
   * @example
   * -- Shorthand
   * {1.625, 2.375}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapPosition.html Online documentation}
   */
  export interface MapPosition {
    readonly x: double
    readonly y: double
  }
  /**
   * Array form of {@link MapPosition}.
   * @see MapPosition
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapPosition.html Online documentation}
   */
  export type MapPositionArray = readonly [double, double]
  /**
   * Red, green, blue and alpha values, all in range [0, 1] or all in range [0, 255] if any value is > 1. All values here are optional. Color channels default to `0`, the alpha channel defaults to `1`.
   *
   * Similar to {@link MapPosition}, Color allows the short-hand notation of passing an array of exactly 3 or 4 numbers. The game usually expects colors to be in pre-multiplied form (color channels are pre-multiplied by alpha).
   * @see ColorArray
   * @example
   * red1 = {r = 0.5, g = 0, b = 0, a = 0.5}  -- Half-opacity red
   * red2 = {r = 0.5, a = 0.5}                -- Same color as red1
   * black = {}                               -- All channels omitted: black
   * red1_short = {0.5, 0, 0, 0.5}            -- Same color as red1 in short-hand notation
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Color.html Online documentation}
   */
  export interface Color {
    readonly r?: float
    readonly g?: float
    readonly b?: float
    readonly a?: float
  }
  /**
   * Array form of {@link Color}.
   * @see Color
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Color.html Online documentation}
   */
  export type ColorArray = readonly [r: double, g: double, b: double, a?: double]
  /**
   * ## Union members
   * - `"center-to-center"`
   * - `"bounding-box-to-bounding-box"`
   * - `"center-to-bounding-box"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RangeMode.html Online documentation}
   */
  export type RangeMode = "center-to-center" | "bounding-box-to-bounding-box" | "center-to-bounding-box"
  export interface BlueprintRollingStockConnection {
    /**
     * The entity_number of 'this' entity in the blueprint.
     */
    readonly stock: uint32
    /**
     * The entity_number of the front stock connection.
     */
    readonly front?: uint32
    /**
     * The entity_number of the back stock connection.
     */
    readonly back?: uint32
  }
  /**
   * Common attributes to all variants of {@link BlueprintEntity}.
   */
  export interface BaseBlueprintEntity {
    /**
     * The entity's unique identifier in the blueprint.
     */
    readonly entity_number: uint32
    /**
     * The prototype name of the entity.
     */
    readonly name: string
    /**
     * The position of the entity.
     */
    readonly position: MapPosition
    /**
     * The direction the entity is facing. Only present for entities that can face in different directions and when the entity is not facing north.
     */
    readonly direction?: defines.direction
    /**
     * Whether this entity is mirrored.
     */
    readonly mirror?: boolean
    /**
     * The prototype name of the entity's quality.
     */
    readonly quality?: string
    /**
     * The items that the entity will request when revived, if any.
     */
    readonly items?: BlueprintInsertPlan[]
    /**
     * The entity tags of the entity, if there are any.
     */
    readonly tags?: Tags
    /**
     * Wires connected to this entity in the blueprint.
     */
    readonly wires?: BlueprintWire[]
    /**
     * Used by entities with a burner energy source.
     */
    readonly burner_fuel_inventory?: BlueprintInventoryWithFilters
  }
  /**
   * Write form of common attributes to all variants of {@link BlueprintEntity}.
   */
  export interface BaseBlueprintEntityWrite {
    /**
     * The entity's unique identifier in the blueprint.
     */
    readonly entity_number: uint32
    /**
     * The prototype name of the entity.
     */
    readonly name: string
    /**
     * The position of the entity.
     */
    readonly position: MapPosition | MapPositionArray
    /**
     * The direction the entity is facing. Only present for entities that can face in different directions and when the entity is not facing north.
     */
    readonly direction?: defines.direction
    /**
     * Whether this entity is mirrored.
     */
    readonly mirror?: boolean
    /**
     * The prototype name of the entity's quality.
     */
    readonly quality?: string
    /**
     * The items that the entity will request when revived, if any.
     */
    readonly items?: BlueprintInsertPlan[]
    /**
     * The entity tags of the entity, if there are any.
     */
    readonly tags?: Tags
    /**
     * Wires connected to this entity in the blueprint.
     */
    readonly wires?: BlueprintWire[]
    /**
     * Used by entities with a burner energy source.
     */
    readonly burner_fuel_inventory?: BlueprintInventoryWithFiltersWrite
  }
  /**
   * `"accumulator"` variant of {@link BlueprintEntity}.
   */
  export interface AccumulatorBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: AccumulatorBlueprintControlBehavior
  }
  export interface AccumulatorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: AccumulatorBlueprintControlBehaviorWrite
  }
  /**
   * `"agricultural-tower"` variant of {@link BlueprintEntity}.
   */
  export interface AgriculturalTowerBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: AgriculturalTowerBlueprintControlBehavior
  }
  export interface AgriculturalTowerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: AgriculturalTowerBlueprintControlBehaviorWrite
  }
  /**
   * `"ammo-turret"` variant of {@link BlueprintEntity}.
   */
  export interface AmmoTurretBlueprintEntity extends BaseBlueprintEntity {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehavior
  }
  export interface AmmoTurretBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehaviorWrite
  }
  /**
   * `"arithmetic-combinator"` variant of {@link BlueprintEntity}.
   */
  export interface ArithmeticCombinatorBlueprintEntity extends BaseBlueprintEntity {
    readonly player_description?: string
    readonly control_behavior?: ArithmeticCombinatorBlueprintControlBehavior
  }
  export interface ArithmeticCombinatorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly player_description?: string
    readonly control_behavior?: ArithmeticCombinatorBlueprintControlBehaviorWrite
  }
  /**
   * `"artillery-turret"` variant of {@link BlueprintEntity}.
   */
  export interface ArtilleryTurretBlueprintEntity extends BaseBlueprintEntity {
    /**
     * Defaults to `true`.
     */
    readonly artillery_auto_targeting?: boolean
    readonly control_behavior?: ArtilleryTurretBlueprintControlBehavior
  }
  export interface ArtilleryTurretBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    /**
     * Defaults to `true`.
     */
    readonly artillery_auto_targeting?: boolean
    readonly control_behavior?: ArtilleryTurretBlueprintControlBehaviorWrite
  }
  /**
   * `"artillery-wagon"` variant of {@link BlueprintEntity}.
   */
  export interface ArtilleryWagonBlueprintEntity extends BaseBlueprintEntity {
    readonly stock_connections?: BlueprintRollingStockConnection
    /**
     * Defaults to `true`.
     */
    readonly artillery_auto_targeting?: boolean
    readonly color?: Color
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
  }
  export interface ArtilleryWagonBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly stock_connections?: BlueprintRollingStockConnection
    /**
     * Defaults to `true`.
     */
    readonly artillery_auto_targeting?: boolean
    readonly color?: Color | ColorArray
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
  }
  /**
   * `"assembling-machine"` variant of {@link BlueprintEntity}.
   */
  export interface AssemblingMachineBlueprintEntity extends BaseBlueprintEntity {
    readonly recipe?: string
    readonly recipe_quality?: string
    readonly control_behavior?: AssemblingMachineBlueprintControlBehavior
  }
  export interface AssemblingMachineBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly recipe?: string
    readonly recipe_quality?: string
    readonly control_behavior?: AssemblingMachineBlueprintControlBehaviorWrite
  }
  /**
   * `"asteroid-collector"` variant of {@link BlueprintEntity}.
   */
  export interface AsteroidCollectorBlueprintEntity extends BaseBlueprintEntity {
    readonly "result-inventory": BlueprintInventory
    readonly "chunk-filter"?: SlotFilter[]
    readonly "control_behavior"?: AsteroidCollectorBlueprintControlBehavior
  }
  export interface AsteroidCollectorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly "result-inventory": BlueprintInventory
    readonly "chunk-filter"?: SlotFilter[]
    readonly "control_behavior"?: AsteroidCollectorBlueprintControlBehaviorWrite
  }
  /**
   * `"boiler"` variant of {@link BlueprintEntity}.
   */
  export interface BoilerBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: BoilerBlueprintControlBehavior
  }
  export interface BoilerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: BoilerBlueprintControlBehaviorWrite
  }
  /**
   * `"car"` variant of {@link BlueprintEntity}.
   */
  export interface CarBlueprintEntity extends BaseBlueprintEntity {
    readonly request_filters: BlueprintLogisticSections
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly trunk_inventory: BlueprintInventoryWithFilters
    readonly ammo_inventory: BlueprintInventoryWithFilters
    readonly driver_is_main_gunner: boolean
    readonly selected_gun_index: ItemStackIndex
    readonly orientation: RealOrientation
  }
  export interface CarBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly request_filters: BlueprintLogisticSectionsWrite
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly trunk_inventory: BlueprintInventoryWithFiltersWrite
    readonly ammo_inventory: BlueprintInventoryWithFiltersWrite
    readonly driver_is_main_gunner: boolean
    readonly selected_gun_index: ItemStackIndex
    readonly orientation: RealOrientation
  }
  /**
   * `"cargo-landing-pad"` variant of {@link BlueprintEntity}.
   */
  export interface CargoLandingPadBlueprintEntity extends BaseBlueprintEntity {
    readonly bar?: uint32
    readonly request_filters: BlueprintLogisticSections
    readonly control_behavior?: CargoLandingPadBlueprintControlBehavior
  }
  export interface CargoLandingPadBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly bar?: uint32
    readonly request_filters: BlueprintLogisticSectionsWrite
    readonly control_behavior?: CargoLandingPadBlueprintControlBehaviorWrite
  }
  /**
   * `"cargo-wagon"` variant of {@link BlueprintEntity}.
   */
  export interface CargoWagonBlueprintEntity extends BaseBlueprintEntity {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly color?: Color
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
    readonly inventory: BlueprintInventoryWithFilters
  }
  export interface CargoWagonBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly color?: Color | ColorArray
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
    readonly inventory: BlueprintInventoryWithFiltersWrite
  }
  /**
   * `"constant-combinator"` variant of {@link BlueprintEntity}.
   */
  export interface ConstantCombinatorBlueprintEntity extends BaseBlueprintEntity {
    readonly player_description?: string
    readonly control_behavior?: ConstantCombinatorBlueprintControlBehavior
  }
  export interface ConstantCombinatorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly player_description?: string
    readonly control_behavior?: ConstantCombinatorBlueprintControlBehaviorWrite
  }
  /**
   * `"container"` variant of {@link BlueprintEntity}.
   */
  export interface ContainerBlueprintEntity extends BaseBlueprintEntity {
    readonly filters?: BlueprintItemFilter[]
    readonly bar?: ItemStackIndex
    readonly control_behavior?: ContainerBlueprintControlBehavior
  }
  export interface ContainerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filters?: readonly BlueprintItemFilterWrite[]
    readonly bar?: ItemStackIndex
    readonly control_behavior?: ContainerBlueprintControlBehaviorWrite
  }
  /**
   * `"decider-combinator"` variant of {@link BlueprintEntity}.
   */
  export interface DeciderCombinatorBlueprintEntity extends BaseBlueprintEntity {
    readonly player_description?: string
    readonly control_behavior?: DeciderCombinatorBlueprintControlBehavior
  }
  export interface DeciderCombinatorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly player_description?: string
    readonly control_behavior?: DeciderCombinatorBlueprintControlBehaviorWrite
  }
  /**
   * `"display-panel"` variant of {@link BlueprintEntity}.
   */
  export interface DisplayPanelBlueprintEntity extends BaseBlueprintEntity {
    readonly text?: string
    readonly icon?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly always_show?: boolean
    /**
     * Defaults to `false`.
     */
    readonly show_in_chart?: boolean
    readonly control_behavior?: DisplayPanelBlueprintControlBehavior
  }
  export interface DisplayPanelBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly text?: string
    readonly icon?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly always_show?: boolean
    /**
     * Defaults to `false`.
     */
    readonly show_in_chart?: boolean
    readonly control_behavior?: DisplayPanelBlueprintControlBehaviorWrite
  }
  /**
   * `"electric-energy-interface"` variant of {@link BlueprintEntity}.
   */
  export interface ElectricEnergyInterfaceBlueprintEntity extends BaseBlueprintEntity {
    readonly power_production?: double
    readonly power_usage?: double
    readonly buffer_size: double
  }
  /**
   * `"electric-turret"` variant of {@link BlueprintEntity}.
   */
  export interface ElectricTurretBlueprintEntity extends BaseBlueprintEntity {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehavior
  }
  export interface ElectricTurretBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehaviorWrite
  }
  /**
   * `"fluid-turret"` variant of {@link BlueprintEntity}.
   */
  export interface FluidTurretBlueprintEntity extends BaseBlueprintEntity {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehavior
  }
  export interface FluidTurretBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehaviorWrite
  }
  /**
   * `"fluid-wagon"` variant of {@link BlueprintEntity}.
   */
  export interface FluidWagonBlueprintEntity extends BaseBlueprintEntity {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly color?: Color
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
  }
  export interface FluidWagonBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly color?: Color | ColorArray
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
  }
  /**
   * `"furnace"` variant of {@link BlueprintEntity}.
   */
  export interface FurnaceBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: FurnaceBlueprintControlBehavior
  }
  export interface FurnaceBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: FurnaceBlueprintControlBehaviorWrite
  }
  /**
   * `"heat-interface"` variant of {@link BlueprintEntity}.
   */
  export interface HeatInterfaceBlueprintEntity extends BaseBlueprintEntity {
    readonly temperature?: double
    readonly mode?: HeatSettingMode
  }
  /**
   * `"heat-pipe"` variant of {@link BlueprintEntity}.
   */
  export interface HeatPipeBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: HeatPipeBlueprintControlBehavior
  }
  export interface HeatPipeBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: HeatPipeBlueprintControlBehaviorWrite
  }
  /**
   * `"infinity-cargo-wagon"` variant of {@link BlueprintEntity}.
   */
  export interface InfinityCargoWagonBlueprintEntity extends BaseBlueprintEntity {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly color?: Color
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
    readonly inventory: BlueprintInventoryWithFilters
    readonly infinity_settings: BlueprintInfinityInventorySettings
  }
  export interface InfinityCargoWagonBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly color?: Color | ColorArray
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
    readonly inventory: BlueprintInventoryWithFiltersWrite
    readonly infinity_settings: BlueprintInfinityInventorySettingsWrite
  }
  /**
   * `"infinity-container"` variant of {@link BlueprintEntity}.
   */
  export interface InfinityContainerBlueprintEntity extends BaseBlueprintEntity {
    readonly filters?: BlueprintItemFilter[]
    readonly bar?: ItemStackIndex
    readonly request_filters?: BlueprintLogisticSections
    readonly infinity_settings: BlueprintInfinityInventorySettings
    readonly saved_request_from_buffers?: boolean
    readonly saved_set_requests?: boolean
    readonly saved_request_filters?: LogisticSections
    readonly saved_storage_filters?: LogisticSections
    readonly override_logistic_mode?: LogisticMode
    readonly control_behavior?: LogisticContainerBlueprintControlBehavior
  }
  export interface InfinityContainerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filters?: readonly BlueprintItemFilterWrite[]
    readonly bar?: ItemStackIndex
    readonly request_filters?: BlueprintLogisticSectionsWrite
    readonly infinity_settings: BlueprintInfinityInventorySettingsWrite
    readonly saved_request_from_buffers?: boolean
    readonly saved_set_requests?: boolean
    readonly saved_request_filters?: LogisticSectionsWrite
    readonly saved_storage_filters?: LogisticSectionsWrite
    readonly override_logistic_mode?: LogisticMode
    readonly control_behavior?: LogisticContainerBlueprintControlBehaviorWrite
  }
  /**
   * `"infinity-pipe"` variant of {@link BlueprintEntity}.
   */
  export interface InfinityPipeBlueprintEntity extends BaseBlueprintEntity {
    readonly infinity_settings: InfinityPipeFilter
  }
  /**
   * `"inserter"` variant of {@link BlueprintEntity}.
   */
  export interface InserterBlueprintEntity extends BaseBlueprintEntity {
    readonly filters?: BlueprintItemFilter[]
    /**
     * Defaults to `"whitelist"`.
     */
    readonly filter_mode?: "whitelist" | "blacklist"
    /**
     * Defaults to `false`.
     */
    readonly use_filters?: boolean
    readonly override_stack_size?: uint8
    readonly spoil_priority?: BlueprintSpoilPriority
    /**
     * Present if position is non-default.
     */
    readonly drop_position?: Vector
    /**
     * Present if position is non-default.
     */
    readonly pickup_position?: Vector
    readonly control_behavior?: InserterBlueprintControlBehavior
  }
  export interface InserterBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filters?: readonly BlueprintItemFilterWrite[]
    /**
     * Defaults to `"whitelist"`.
     */
    readonly filter_mode?: "whitelist" | "blacklist"
    /**
     * Defaults to `false`.
     */
    readonly use_filters?: boolean
    readonly override_stack_size?: uint8
    readonly spoil_priority?: BlueprintSpoilPriority
    /**
     * Present if position is non-default.
     */
    readonly drop_position?: Vector | VectorTable
    /**
     * Present if position is non-default.
     */
    readonly pickup_position?: Vector | VectorTable
    readonly control_behavior?: InserterBlueprintControlBehaviorWrite
  }
  /**
   * `"lab"` variant of {@link BlueprintEntity}.
   */
  export interface LabBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: LabBlueprintControlBehavior
  }
  export interface LabBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: LabBlueprintControlBehaviorWrite
  }
  /**
   * `"lamp"` variant of {@link BlueprintEntity}.
   */
  export interface LampBlueprintEntity extends BaseBlueprintEntity {
    readonly color?: Color
    /**
     * Defaults to `false`.
     */
    readonly always_on?: boolean
    readonly control_behavior?: LampBlueprintControlBehavior
  }
  export interface LampBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly color?: Color | ColorArray
    /**
     * Defaults to `false`.
     */
    readonly always_on?: boolean
    readonly control_behavior?: LampBlueprintControlBehaviorWrite
  }
  /**
   * `"lane-splitter"` variant of {@link BlueprintEntity}.
   */
  export interface LaneSplitterBlueprintEntity extends BaseBlueprintEntity {
    readonly filter?: ItemFilter
    readonly input_priority?: SplitterPriority
    readonly output_priority?: SplitterPriority
  }
  export interface LaneSplitterBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filter?: ItemFilterWrite
    readonly input_priority?: SplitterPriority
    readonly output_priority?: SplitterPriority
  }
  /**
   * `"land-mine"` variant of {@link BlueprintEntity}.
   */
  export interface LandMineBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: LandMineBlueprintControlBehavior
  }
  export interface LandMineBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: LandMineBlueprintControlBehaviorWrite
  }
  /**
   * `"linked-belt"` variant of {@link BlueprintEntity}.
   */
  export interface LinkedBeltBlueprintEntity extends BaseBlueprintEntity {
    readonly type: BeltConnectionType
    readonly belt_link?: uint32
  }
  /**
   * `"linked-container"` variant of {@link BlueprintEntity}.
   */
  export interface LinkedContainerBlueprintEntity extends BaseBlueprintEntity {
    readonly link_id: uint32
  }
  /**
   * `"loader"` variant of {@link BlueprintEntity}.
   */
  export interface LoaderBlueprintEntity extends BaseBlueprintEntity {
    readonly filters?: BlueprintItemFilter[]
    /**
     * Defaults to `"none"`.
     */
    readonly filter_mode?: PrototypeFilterMode
    readonly type: BeltConnectionType
    readonly belt_stack_size_override?: uint8
    readonly control_behavior?: LoaderBlueprintControlBehavior
  }
  export interface LoaderBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filters?: readonly BlueprintItemFilterWrite[]
    /**
     * Defaults to `"none"`.
     */
    readonly filter_mode?: PrototypeFilterMode
    readonly type: BeltConnectionType
    readonly belt_stack_size_override?: uint8
    readonly control_behavior?: LoaderBlueprintControlBehaviorWrite
  }
  /**
   * `"loader-1x1"` variant of {@link BlueprintEntity}.
   */
  export interface Loader1x1BlueprintEntity extends BaseBlueprintEntity {
    readonly filters?: BlueprintItemFilter[]
    /**
     * Defaults to `"none"`.
     */
    readonly filter_mode?: PrototypeFilterMode
    readonly type: BeltConnectionType
    readonly belt_stack_size_override?: uint8
    readonly control_behavior?: LoaderBlueprintControlBehavior
  }
  export interface Loader1x1BlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filters?: readonly BlueprintItemFilterWrite[]
    /**
     * Defaults to `"none"`.
     */
    readonly filter_mode?: PrototypeFilterMode
    readonly type: BeltConnectionType
    readonly belt_stack_size_override?: uint8
    readonly control_behavior?: LoaderBlueprintControlBehaviorWrite
  }
  /**
   * `"locomotive"` variant of {@link BlueprintEntity}.
   */
  export interface LocomotiveBlueprintEntity extends BaseBlueprintEntity {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly schedule?: BlueprintSchedule
    readonly color?: Color
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
  }
  export interface LocomotiveBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly stock_connections?: BlueprintRollingStockConnection
    readonly schedule?: BlueprintScheduleWrite
    readonly color?: Color | ColorArray
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly orientation: RealOrientation
    readonly copy_color_from_train_stop: boolean
  }
  /**
   * `"logistic-container"` variant of {@link BlueprintEntity}.
   */
  export interface LogisticContainerBlueprintEntity extends BaseBlueprintEntity {
    readonly filters?: BlueprintItemFilter[]
    readonly bar?: ItemStackIndex
    readonly request_filters: BlueprintLogisticSections
    readonly control_behavior?: LogisticContainerBlueprintControlBehavior
  }
  export interface LogisticContainerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filters?: readonly BlueprintItemFilterWrite[]
    readonly bar?: ItemStackIndex
    readonly request_filters: BlueprintLogisticSectionsWrite
    readonly control_behavior?: LogisticContainerBlueprintControlBehaviorWrite
  }
  /**
   * `"mining-drill"` variant of {@link BlueprintEntity}.
   */
  export interface MiningDrillBlueprintEntity extends BaseBlueprintEntity {
    readonly filter?: BlueprintMiningDrillFilter
    readonly control_behavior?: MiningDrillBlueprintControlBehavior
  }
  export interface MiningDrillBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filter?: BlueprintMiningDrillFilter
    readonly control_behavior?: MiningDrillBlueprintControlBehaviorWrite
  }
  /**
   * `"offshore-pump"` variant of {@link BlueprintEntity}.
   */
  export interface OffshorePumpBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: GenericOnOffBlueprintControlBehavior
  }
  export interface OffshorePumpBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: GenericOnOffBlueprintControlBehaviorWrite
  }
  /**
   * `"pipe"` variant of {@link BlueprintEntity}.
   */
  export interface PipeBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: SingleFluidBoxBlueprintControlBehavior
  }
  export interface PipeBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: SingleFluidBoxBlueprintControlBehaviorWrite
  }
  /**
   * `"pipe-to-ground"` variant of {@link BlueprintEntity}.
   */
  export interface PipeToGroundBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: SingleFluidBoxBlueprintControlBehavior
  }
  export interface PipeToGroundBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: SingleFluidBoxBlueprintControlBehaviorWrite
  }
  /**
   * `"power-switch"` variant of {@link BlueprintEntity}.
   */
  export interface PowerSwitchBlueprintEntity extends BaseBlueprintEntity {
    readonly switch_state?: boolean
    readonly control_behavior?: GenericOnOffBlueprintControlBehavior
  }
  export interface PowerSwitchBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly switch_state?: boolean
    readonly control_behavior?: GenericOnOffBlueprintControlBehaviorWrite
  }
  /**
   * `"programmable-speaker"` variant of {@link BlueprintEntity}.
   */
  export interface ProgrammableSpeakerBlueprintEntity extends BaseBlueprintEntity {
    readonly parameters: ProgrammableSpeakerParameters
    readonly alert_parameters: ProgrammableSpeakerAlertParameters
    readonly control_behavior?: ProgrammableSpeakerBlueprintControlBehavior
  }
  export interface ProgrammableSpeakerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly parameters: ProgrammableSpeakerParametersWrite
    readonly alert_parameters: ProgrammableSpeakerAlertParametersWrite
    readonly control_behavior?: ProgrammableSpeakerBlueprintControlBehaviorWrite
  }
  /**
   * `"proxy-container"` variant of {@link BlueprintEntity}.
   */
  export interface ProxyContainerBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: ProxyContainerBlueprintControlBehavior
  }
  export interface ProxyContainerBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: ProxyContainerBlueprintControlBehaviorWrite
  }
  /**
   * `"pump"` variant of {@link BlueprintEntity}.
   */
  export interface PumpBlueprintEntity extends BaseBlueprintEntity {
    readonly fluid_filter?: string
    readonly control_behavior?: PumpBlueprintControlBehavior
  }
  export interface PumpBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly fluid_filter?: string
    readonly control_behavior?: PumpBlueprintControlBehaviorWrite
  }
  /**
   * `"radar"` variant of {@link BlueprintEntity}.
   */
  export interface RadarBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: RadarBlueprintControlBehavior
  }
  export interface RadarBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: RadarBlueprintControlBehaviorWrite
  }
  /**
   * `"rail-chain-signal"` variant of {@link BlueprintEntity}.
   */
  export interface RailChainSignalBlueprintEntity extends BaseBlueprintEntity {
    /**
     * Defaults to `"ground"`.
     */
    readonly rail_layer?: "ground" | "elevated"
    readonly control_behavior?: RailSignalBaseBlueprintControlBehavior
  }
  export interface RailChainSignalBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    /**
     * Defaults to `"ground"`.
     */
    readonly rail_layer?: "ground" | "elevated"
    readonly control_behavior?: RailSignalBaseBlueprintControlBehaviorWrite
  }
  /**
   * `"rail-signal"` variant of {@link BlueprintEntity}.
   */
  export interface RailSignalBlueprintEntity extends BaseBlueprintEntity {
    /**
     * Defaults to `"ground"`.
     */
    readonly rail_layer?: "ground" | "elevated"
    readonly control_behavior?: RailSignalBaseBlueprintControlBehavior
  }
  export interface RailSignalBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    /**
     * Defaults to `"ground"`.
     */
    readonly rail_layer?: "ground" | "elevated"
    readonly control_behavior?: RailSignalBaseBlueprintControlBehaviorWrite
  }
  /**
   * `"reactor"` variant of {@link BlueprintEntity}.
   */
  export interface ReactorBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: ReactorBlueprintControlBehavior
  }
  export interface ReactorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: ReactorBlueprintControlBehaviorWrite
  }
  /**
   * `"roboport"` variant of {@link BlueprintEntity}.
   */
  export interface RoboportBlueprintEntity extends BaseBlueprintEntity {
    readonly request_filters: BlueprintLogisticSections
    readonly control_behavior?: RoboportBlueprintControlBehavior
  }
  export interface RoboportBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly request_filters: BlueprintLogisticSectionsWrite
    readonly control_behavior?: RoboportBlueprintControlBehaviorWrite
  }
  /**
   * `"rocket-silo"` variant of {@link BlueprintEntity}.
   */
  export interface RocketSiloBlueprintEntity extends BaseBlueprintEntity {
    readonly recipe?: string
    readonly recipe_quality?: string
    readonly use_transitional_requests?: boolean
    readonly launch_to_orbit_automatically?: boolean
    readonly control_behavior?: RocketSiloBlueprintControlBehavior
  }
  export interface RocketSiloBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly recipe?: string
    readonly recipe_quality?: string
    readonly use_transitional_requests?: boolean
    readonly launch_to_orbit_automatically?: boolean
    readonly control_behavior?: RocketSiloBlueprintControlBehaviorWrite
  }
  /**
   * `"selector-combinator"` variant of {@link BlueprintEntity}.
   */
  export interface SelectorCombinatorBlueprintEntity extends BaseBlueprintEntity {
    readonly player_description?: string
    readonly control_behavior?: SelectorCombinatorParameters
  }
  export interface SelectorCombinatorBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly player_description?: string
    readonly control_behavior?: SelectorCombinatorParametersWrite
  }
  /**
   * `"space-platform-hub"` variant of {@link BlueprintEntity}.
   */
  export interface SpacePlatformHubBlueprintEntity extends BaseBlueprintEntity {
    readonly bar?: uint32
    readonly request_filters: BlueprintLogisticSections
    readonly request_missing_construction_materials: boolean
    readonly control_behavior?: SpacePlatformHubBlueprintControlBehavior
    readonly providing_to_other_platforms?: boolean
  }
  export interface SpacePlatformHubBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly bar?: uint32
    readonly request_filters: BlueprintLogisticSectionsWrite
    readonly request_missing_construction_materials: boolean
    readonly control_behavior?: SpacePlatformHubBlueprintControlBehaviorWrite
    readonly providing_to_other_platforms?: boolean
  }
  /**
   * `"splitter"` variant of {@link BlueprintEntity}.
   */
  export interface SplitterBlueprintEntity extends BaseBlueprintEntity {
    readonly filter?: ItemFilter
    readonly input_priority?: SplitterPriority
    readonly output_priority?: SplitterPriority
    readonly control_behavior?: SplitterBlueprintControlBehavior
  }
  export interface SplitterBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly filter?: ItemFilterWrite
    readonly input_priority?: SplitterPriority
    readonly output_priority?: SplitterPriority
    readonly control_behavior?: SplitterBlueprintControlBehaviorWrite
  }
  /**
   * `"spider-vehicle"` variant of {@link BlueprintEntity}.
   */
  export interface SpiderVehicleBlueprintEntity extends BaseBlueprintEntity {
    readonly request_filters: BlueprintLogisticSections
    readonly enable_logistics_while_moving: boolean
    readonly grid?: BlueprintEquipment[]
    readonly trunk_inventory: BlueprintInventoryWithFilters
    readonly ammo_inventory: BlueprintInventoryWithFilters
    readonly driver_is_main_gunner: boolean
    readonly automatic_targeting_parameters: VehicleAutomaticTargetingParameters
    readonly selected_gun_index: ItemStackIndex
    readonly color?: Color
    readonly label?: string
  }
  export interface SpiderVehicleBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly request_filters: BlueprintLogisticSectionsWrite
    readonly enable_logistics_while_moving: boolean
    readonly grid?: readonly BlueprintEquipmentWrite[]
    readonly trunk_inventory: BlueprintInventoryWithFiltersWrite
    readonly ammo_inventory: BlueprintInventoryWithFiltersWrite
    readonly driver_is_main_gunner: boolean
    readonly automatic_targeting_parameters: VehicleAutomaticTargetingParameters
    readonly selected_gun_index: ItemStackIndex
    readonly color?: Color | ColorArray
    readonly label?: string
  }
  /**
   * `"storage-tank"` variant of {@link BlueprintEntity}.
   */
  export interface StorageTankBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: SingleFluidBoxBlueprintControlBehavior
  }
  export interface StorageTankBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: SingleFluidBoxBlueprintControlBehaviorWrite
  }
  /**
   * `"train-stop"` variant of {@link BlueprintEntity}.
   */
  export interface TrainStopBlueprintEntity extends BaseBlueprintEntity {
    readonly station: string
    readonly color?: Color
    readonly manual_trains_limit?: uint32
    readonly priority?: uint8
    readonly control_behavior?: TrainStopBlueprintControlBehavior
  }
  export interface TrainStopBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly station: string
    readonly color?: Color | ColorArray
    readonly manual_trains_limit?: uint32
    readonly priority?: uint8
    readonly control_behavior?: TrainStopBlueprintControlBehaviorWrite
  }
  /**
   * `"transport-belt"` variant of {@link BlueprintEntity}.
   */
  export interface TransportBeltBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: TransportBeltBlueprintControlBehavior
  }
  export interface TransportBeltBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: TransportBeltBlueprintControlBehaviorWrite
  }
  /**
   * `"turret"` variant of {@link BlueprintEntity}.
   */
  export interface TurretBlueprintEntity extends BaseBlueprintEntity {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehavior
  }
  export interface TurretBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly "priority-list"?: SlotFilter[]
    /**
     * Defaults to `false`.
     */
    readonly "ignore-unprioritised"?: boolean
    readonly "control_behavior"?: TurretBlueprintControlBehaviorWrite
  }
  /**
   * `"underground-belt"` variant of {@link BlueprintEntity}.
   */
  export interface UndergroundBeltBlueprintEntity extends BaseBlueprintEntity {
    readonly type: BeltConnectionType
  }
  /**
   * `"valve"` variant of {@link BlueprintEntity}.
   */
  export interface ValveBlueprintEntity extends BaseBlueprintEntity {
    readonly valve_threshold_override?: float
  }
  /**
   * `"wall"` variant of {@link BlueprintEntity}.
   */
  export interface WallBlueprintEntity extends BaseBlueprintEntity {
    readonly control_behavior?: WallBlueprintControlBehavior
  }
  export interface WallBlueprintEntityWrite extends BaseBlueprintEntityWrite {
    readonly control_behavior?: WallBlueprintControlBehaviorWrite
  }
  /**
   * The representation of an entity inside of a blueprint.
   *
   * Base attributes: {@link BaseBlueprintEntity}
   *
   * Other attributes may be specified depending on the type of entity:
   * - `"accumulator"`: {@link AccumulatorBlueprintEntity}
   * - `"agricultural-tower"`: {@link AgriculturalTowerBlueprintEntity}
   * - `"ammo-turret"`: {@link AmmoTurretBlueprintEntity}
   * - `"arithmetic-combinator"`: {@link ArithmeticCombinatorBlueprintEntity}
   * - `"artillery-turret"`: {@link ArtilleryTurretBlueprintEntity}
   * - `"artillery-wagon"`: {@link ArtilleryWagonBlueprintEntity}
   * - `"assembling-machine"`: {@link AssemblingMachineBlueprintEntity}
   * - `"asteroid-collector"`: {@link AsteroidCollectorBlueprintEntity}
   * - `"boiler"`: {@link BoilerBlueprintEntity}
   * - `"car"`: {@link CarBlueprintEntity}
   * - `"cargo-landing-pad"`: {@link CargoLandingPadBlueprintEntity}
   * - `"cargo-wagon"`: {@link CargoWagonBlueprintEntity}
   * - `"constant-combinator"`: {@link ConstantCombinatorBlueprintEntity}
   * - `"container"`: {@link ContainerBlueprintEntity}
   * - `"decider-combinator"`: {@link DeciderCombinatorBlueprintEntity}
   * - `"display-panel"`: {@link DisplayPanelBlueprintEntity}
   * - `"electric-energy-interface"`: {@link ElectricEnergyInterfaceBlueprintEntity}
   * - `"electric-turret"`: {@link ElectricTurretBlueprintEntity}
   * - `"fluid-turret"`: {@link FluidTurretBlueprintEntity}
   * - `"fluid-wagon"`: {@link FluidWagonBlueprintEntity}
   * - `"furnace"`: {@link FurnaceBlueprintEntity}
   * - `"heat-interface"`: {@link HeatInterfaceBlueprintEntity}
   * - `"heat-pipe"`: {@link HeatPipeBlueprintEntity}
   * - `"infinity-cargo-wagon"`: {@link InfinityCargoWagonBlueprintEntity}
   * - `"infinity-container"`: {@link InfinityContainerBlueprintEntity}
   * - `"infinity-pipe"`: {@link InfinityPipeBlueprintEntity}
   * - `"inserter"`: {@link InserterBlueprintEntity}
   * - `"lab"`: {@link LabBlueprintEntity}
   * - `"lamp"`: {@link LampBlueprintEntity}
   * - `"lane-splitter"`: {@link LaneSplitterBlueprintEntity}
   * - `"land-mine"`: {@link LandMineBlueprintEntity}
   * - `"linked-belt"`: {@link LinkedBeltBlueprintEntity}
   * - `"linked-container"`: {@link LinkedContainerBlueprintEntity}
   * - `"loader"`: {@link LoaderBlueprintEntity}
   * - `"loader-1x1"`: {@link Loader1x1BlueprintEntity}
   * - `"locomotive"`: {@link LocomotiveBlueprintEntity}
   * - `"logistic-container"`: {@link LogisticContainerBlueprintEntity}
   * - `"mining-drill"`: {@link MiningDrillBlueprintEntity}
   * - `"offshore-pump"`: {@link OffshorePumpBlueprintEntity}
   * - `"pipe"`: {@link PipeBlueprintEntity}
   * - `"pipe-to-ground"`: {@link PipeToGroundBlueprintEntity}
   * - `"power-switch"`: {@link PowerSwitchBlueprintEntity}
   * - `"programmable-speaker"`: {@link ProgrammableSpeakerBlueprintEntity}
   * - `"proxy-container"`: {@link ProxyContainerBlueprintEntity}
   * - `"pump"`: {@link PumpBlueprintEntity}
   * - `"radar"`: {@link RadarBlueprintEntity}
   * - `"rail-chain-signal"`: {@link RailChainSignalBlueprintEntity}
   * - `"rail-signal"`: {@link RailSignalBlueprintEntity}
   * - `"reactor"`: {@link ReactorBlueprintEntity}
   * - `"roboport"`: {@link RoboportBlueprintEntity}
   * - `"rocket-silo"`: {@link RocketSiloBlueprintEntity}
   * - `"selector-combinator"`: {@link SelectorCombinatorBlueprintEntity}
   * - `"space-platform-hub"`: {@link SpacePlatformHubBlueprintEntity}
   * - `"splitter"`: {@link SplitterBlueprintEntity}
   * - `"spider-vehicle"`: {@link SpiderVehicleBlueprintEntity}
   * - `"storage-tank"`: {@link StorageTankBlueprintEntity}
   * - `"train-stop"`: {@link TrainStopBlueprintEntity}
   * - `"transport-belt"`: {@link TransportBeltBlueprintEntity}
   * - `"turret"`: {@link TurretBlueprintEntity}
   * - `"underground-belt"`: {@link UndergroundBeltBlueprintEntity}
   * - `"valve"`: {@link ValveBlueprintEntity}
   * - `"wall"`: {@link WallBlueprintEntity}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintEntity.html Online documentation}
   */
  export type BlueprintEntity =
    | AccumulatorBlueprintEntity
    | AgriculturalTowerBlueprintEntity
    | AmmoTurretBlueprintEntity
    | ArithmeticCombinatorBlueprintEntity
    | ArtilleryTurretBlueprintEntity
    | ArtilleryWagonBlueprintEntity
    | AssemblingMachineBlueprintEntity
    | AsteroidCollectorBlueprintEntity
    | BoilerBlueprintEntity
    | CarBlueprintEntity
    | CargoLandingPadBlueprintEntity
    | CargoWagonBlueprintEntity
    | ConstantCombinatorBlueprintEntity
    | ContainerBlueprintEntity
    | DeciderCombinatorBlueprintEntity
    | DisplayPanelBlueprintEntity
    | ElectricEnergyInterfaceBlueprintEntity
    | ElectricTurretBlueprintEntity
    | FluidTurretBlueprintEntity
    | FluidWagonBlueprintEntity
    | FurnaceBlueprintEntity
    | HeatInterfaceBlueprintEntity
    | HeatPipeBlueprintEntity
    | InfinityCargoWagonBlueprintEntity
    | InfinityContainerBlueprintEntity
    | InfinityPipeBlueprintEntity
    | InserterBlueprintEntity
    | LabBlueprintEntity
    | LampBlueprintEntity
    | LaneSplitterBlueprintEntity
    | LandMineBlueprintEntity
    | LinkedBeltBlueprintEntity
    | LinkedContainerBlueprintEntity
    | LoaderBlueprintEntity
    | Loader1x1BlueprintEntity
    | LocomotiveBlueprintEntity
    | LogisticContainerBlueprintEntity
    | MiningDrillBlueprintEntity
    | OffshorePumpBlueprintEntity
    | PipeBlueprintEntity
    | PipeToGroundBlueprintEntity
    | PowerSwitchBlueprintEntity
    | ProgrammableSpeakerBlueprintEntity
    | ProxyContainerBlueprintEntity
    | PumpBlueprintEntity
    | RadarBlueprintEntity
    | RailChainSignalBlueprintEntity
    | RailSignalBlueprintEntity
    | ReactorBlueprintEntity
    | RoboportBlueprintEntity
    | RocketSiloBlueprintEntity
    | SelectorCombinatorBlueprintEntity
    | SpacePlatformHubBlueprintEntity
    | SplitterBlueprintEntity
    | SpiderVehicleBlueprintEntity
    | StorageTankBlueprintEntity
    | TrainStopBlueprintEntity
    | TransportBeltBlueprintEntity
    | TurretBlueprintEntity
    | UndergroundBeltBlueprintEntity
    | ValveBlueprintEntity
    | WallBlueprintEntity
  /**
   * Write form of {@link BlueprintEntity}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintEntity.html Online documentation}
   */
  export type BlueprintEntityWrite =
    | AccumulatorBlueprintEntityWrite
    | AgriculturalTowerBlueprintEntityWrite
    | AmmoTurretBlueprintEntityWrite
    | ArithmeticCombinatorBlueprintEntityWrite
    | ArtilleryTurretBlueprintEntityWrite
    | ArtilleryWagonBlueprintEntityWrite
    | AssemblingMachineBlueprintEntityWrite
    | AsteroidCollectorBlueprintEntityWrite
    | BoilerBlueprintEntityWrite
    | CarBlueprintEntityWrite
    | CargoLandingPadBlueprintEntityWrite
    | CargoWagonBlueprintEntityWrite
    | ConstantCombinatorBlueprintEntityWrite
    | ContainerBlueprintEntityWrite
    | DeciderCombinatorBlueprintEntityWrite
    | DisplayPanelBlueprintEntityWrite
    | ElectricEnergyInterfaceBlueprintEntity
    | ElectricTurretBlueprintEntityWrite
    | FluidTurretBlueprintEntityWrite
    | FluidWagonBlueprintEntityWrite
    | FurnaceBlueprintEntityWrite
    | HeatInterfaceBlueprintEntity
    | HeatPipeBlueprintEntityWrite
    | InfinityCargoWagonBlueprintEntityWrite
    | InfinityContainerBlueprintEntityWrite
    | InfinityPipeBlueprintEntity
    | InserterBlueprintEntityWrite
    | LabBlueprintEntityWrite
    | LampBlueprintEntityWrite
    | LaneSplitterBlueprintEntityWrite
    | LandMineBlueprintEntityWrite
    | LinkedBeltBlueprintEntity
    | LinkedContainerBlueprintEntity
    | LoaderBlueprintEntityWrite
    | Loader1x1BlueprintEntityWrite
    | LocomotiveBlueprintEntityWrite
    | LogisticContainerBlueprintEntityWrite
    | MiningDrillBlueprintEntityWrite
    | OffshorePumpBlueprintEntityWrite
    | PipeBlueprintEntityWrite
    | PipeToGroundBlueprintEntityWrite
    | PowerSwitchBlueprintEntityWrite
    | ProgrammableSpeakerBlueprintEntityWrite
    | ProxyContainerBlueprintEntityWrite
    | PumpBlueprintEntityWrite
    | RadarBlueprintEntityWrite
    | RailChainSignalBlueprintEntityWrite
    | RailSignalBlueprintEntityWrite
    | ReactorBlueprintEntityWrite
    | RoboportBlueprintEntityWrite
    | RocketSiloBlueprintEntityWrite
    | SelectorCombinatorBlueprintEntityWrite
    | SpacePlatformHubBlueprintEntityWrite
    | SplitterBlueprintEntityWrite
    | SpiderVehicleBlueprintEntityWrite
    | StorageTankBlueprintEntityWrite
    | TrainStopBlueprintEntityWrite
    | TransportBeltBlueprintEntityWrite
    | TurretBlueprintEntityWrite
    | UndergroundBeltBlueprintEntity
    | ValveBlueprintEntity
    | WallBlueprintEntityWrite
  /**
   * Describes a single wire in the blueprint. The members of the tuple are, in order:
   *
   * - `source_entity_number`
   *
   * - `source_wire_connector_id`
   *
   * - `target_entity_number`
   *
   * - `target_wire_connector_id`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintWire.html Online documentation}
   */
  export type BlueprintWire = [
    source_entity_number: uint32,
    source_wire_connector_id: defines.wire_connector_id,
    target_entity_number: uint32,
    target_wire_connector_id: defines.wire_connector_id,
  ]
  /**
   * Common attributes to all variants of {@link UndoRedoAction}.
   */
  export interface BaseUndoRedoAction {
    /**
     * The type of action that was undone or redone.
     */
    readonly type:
      | "built-entity"
      | "built-tile"
      | "copy-entity-settings"
      | "removed-entity"
      | "removed-tile"
      | "upgraded-entity"
      | "upgraded-modules"
      | "wire-added"
      | "wire-removed"
      | "rotated-entity"
    /**
     * The tags attached to the undo action, if any.
     */
    readonly tags?: Tags
  }
  /**
   * `"built-entity"` variant of {@link UndoRedoAction}.
   */
  export interface BuiltEntityUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The specification of the built entity.
     */
    readonly target: BlueprintEntity
    /**
     * The surface of the built entity.
     */
    readonly surface_index?: SurfaceIndex
  }
  /**
   * `"removed-entity"` variant of {@link UndoRedoAction}.
   */
  export interface RemovedEntityUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The specification of the removed entity.
     */
    readonly target: BlueprintEntity
    /**
     * The surface from which the entity was removed. Not present for entities the game can't restore, like trees or rocks.
     */
    readonly surface_index?: SurfaceIndex
    /**
     * The items that the entity will request when revived, if there are any. It's a mapping of prototype names to amounts. Not present for entities the game can't restore, like trees or rocks.
     */
    readonly insert_plan?: BlueprintInsertPlan[]
    /**
     * The schedule of the entity, if it has one. Only relevant for locomotives. Not present for entities the game can't restore, like trees or rocks.
     */
    readonly schedule?: BlueprintSchedule
    /**
     * The equipment for the equipment grid if any.
     */
    readonly grid?: UndoRedoEquipment[]
  }
  /**
   * `"built-tile"` variant of {@link UndoRedoAction}.
   */
  export interface BuiltTileUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The position of the newly built tile.
     */
    readonly position: TilePosition
    /**
     * The surface on which the tile was built.
     */
    readonly surface_index: SurfaceIndex
    /**
     * The prototype name of the replaced tile, if any was replaced.
     */
    readonly previous_tile?: string
    /**
     * The prototype name of the newly built tile.
     */
    readonly new_tile: string
  }
  /**
   * `"removed-tile"` variant of {@link UndoRedoAction}.
   */
  export interface RemovedTileUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The position of the removed tile.
     */
    readonly position: TilePosition
    /**
     * The surface from which the tile was removed.
     */
    readonly surface_index: SurfaceIndex
    /**
     * The prototype name of the removed tile.
     */
    readonly previous_tile: string
  }
  /**
   * `"upgraded-entity"` variant of {@link UndoRedoAction}.
   */
  export interface UpgradedEntityUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The specification of the upgraded entity.
     */
    readonly target: BlueprintEntity
    /**
     * The surface of the upgraded entity.
     */
    readonly surface_index?: SurfaceIndex
    /**
     * The prototype name of the upgraded entity.
     */
    readonly original_name: string
    /**
     * The quality prototype name of the entity before upgrading.
     */
    readonly original_quality_name: string
  }
  /**
   * `"upgraded-modules"` variant of {@link UndoRedoAction}.
   */
  export interface UpgradedModulesUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The specification of the upgraded entity.
     */
    readonly target: BlueprintEntity
    /**
     * The surface of the upgraded entity.
     */
    readonly surface_index?: SurfaceIndex
    /**
     * The modules present in the target before the upgrade.
     */
    readonly modules_before: BlueprintInsertPlan
  }
  /**
   * `"wire-added"` variant of {@link UndoRedoAction}.
   */
  export interface WireAddedUndoRedoAction extends BaseUndoRedoAction {
    readonly a: BlueprintWireEnd
    readonly b: BlueprintWireEnd
  }
  /**
   * `"wire-removed"` variant of {@link UndoRedoAction}.
   */
  export interface WireRemovedUndoRedoAction extends BaseUndoRedoAction {
    readonly a: BlueprintWireEnd
    readonly b: BlueprintWireEnd
  }
  /**
   * `"rotated-entity"` variant of {@link UndoRedoAction}.
   */
  export interface RotatedEntityUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The specification of the rotated entity.
     */
    readonly target: BlueprintEntity
    /**
     * The surface of the rotated entity.
     */
    readonly surface_index?: SurfaceIndex
    /**
     * The direction of the entity before upgrading.
     */
    readonly original_direction: defines.direction
    readonly original_mirroring: boolean
  }
  /**
   * `"copy-entity-settings"` variant of {@link UndoRedoAction}.
   */
  export interface CopyEntitySettingsUndoRedoAction extends BaseUndoRedoAction {
    /**
     * The specification of the entity the settings were pasted onto.
     */
    readonly target?: BlueprintEntity
    /**
     * The surface of the entity the settings were pasted onto.
     */
    readonly surface_index?: SurfaceIndex
    readonly entity_with_previous_settings?: BlueprintEntity
  }
  /**
   * Base attributes: {@link BaseUndoRedoAction}
   *
   * Other attributes may be specified depending on `type` (unless the action is invalid):
   * - `"built-entity"`: {@link BuiltEntityUndoRedoAction}
   * - `"removed-entity"`: {@link RemovedEntityUndoRedoAction}
   * - `"built-tile"`: {@link BuiltTileUndoRedoAction}
   * - `"removed-tile"`: {@link RemovedTileUndoRedoAction}
   * - `"upgraded-entity"`: {@link UpgradedEntityUndoRedoAction}
   * - `"upgraded-modules"`: {@link UpgradedModulesUndoRedoAction}
   * - `"wire-added"`: {@link WireAddedUndoRedoAction}
   * - `"wire-removed"`: {@link WireRemovedUndoRedoAction}
   * - `"rotated-entity"`: {@link RotatedEntityUndoRedoAction}
   * - `"copy-entity-settings"`: {@link CopyEntitySettingsUndoRedoAction}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/UndoRedoAction.html Online documentation}
   */
  export type UndoRedoAction =
    | BuiltEntityUndoRedoAction
    | RemovedEntityUndoRedoAction
    | BuiltTileUndoRedoAction
    | RemovedTileUndoRedoAction
    | UpgradedEntityUndoRedoAction
    | UpgradedModulesUndoRedoAction
    | WireAddedUndoRedoAction
    | WireRemovedUndoRedoAction
    | RotatedEntityUndoRedoAction
    | CopyEntitySettingsUndoRedoAction
  export interface BlueprintWireEnd {
    readonly entity: BlueprintEntity
    readonly surface_index?: SurfaceIndex
    readonly connector: defines.wire_connector_id
  }
  /**
   * The internal name of a game control (key binding).
   *
   * ## Union members
   * - `"move-up"`
   * - `"move-down"`
   * - `"move-left"`
   * - `"move-right"`
   * - `"alternative-gui-move-up"`
   * - `"alternative-gui-move-down"`
   * - `"alternative-gui-move-left"`
   * - `"alternative-gui-move-right"`
   * - `"open-character-gui"`
   * - `"open-gui"`
   * - `"confirm-gui"`
   * - `"toggle-free-cursor"`
   * - `"mine"`
   * - `"build"`
   * - `"build-ghost"`
   * - `"super-forced-build"`
   * - `"clear-cursor"`
   * - `"pipette"`
   * - `"rotate"`
   * - `"reverse-rotate"`
   * - `"flip-horizontal"`
   * - `"flip-vertical"`
   * - `"pick-items"`
   * - `"drop-cursor"`
   * - `"show-info"`
   * - `"hide-tall-entities"`
   * - `"shoot-enemy"`
   * - `"shoot-selected"`
   * - `"next-weapon"`
   * - `"toggle-driving"`
   * - `"zoom-in"`
   * - `"zoom-out"`
   * - `"use-item"`
   * - `"alternative-use-item"`
   * - `"toggle-console"`
   * - `"copy-entity-settings"`
   * - `"paste-entity-settings"`
   * - `"controller-gui-logistics-tab"`
   * - `"controller-gui-character-tab"`
   * - `"controller-gui-crafting-tab"`
   * - `"toggle-rail-layer"`
   * - `"select-for-blueprint"`
   * - `"select-for-cancel-deconstruct"`
   * - `"select-for-super-forced-deconstruct"`
   * - `"reverse-select"`
   * - `"alt-reverse-select"`
   * - `"deselect"`
   * - `"cycle-blueprint-forwards"`
   * - `"cycle-blueprint-backwards"`
   * - `"focus-search"`
   * - `"larger-terrain-building-area"`
   * - `"smaller-terrain-building-area"`
   * - `"remove-pole-cables"`
   * - `"build-with-obstacle-avoidance"`
   * - `"add-station"`
   * - `"add-temporary-station"`
   * - `"rename-all"`
   * - `"fast-wait-condition"`
   * - `"drag-map"`
   * - `"move-tag"`
   * - `"place-in-chat"`
   * - `"place-ping"`
   * - `"pin"`
   * - `"activate-tooltip"`
   * - `"next-surface"`
   * - `"previous-surface"`
   * - `"cycle-quality-up"`
   * - `"cycle-quality-down"`
   * - `"scroll-tooltip-up"`
   * - `"scroll-tooltip-down"`
   * - `"visualize-entity-fluid-segments"`
   * - `"craft"`
   * - `"craft-5"`
   * - `"craft-all"`
   * - `"cancel-craft"`
   * - `"cancel-craft-5"`
   * - `"cancel-craft-all"`
   * - `"pick-item"`
   * - `"stack-transfer"`
   * - `"inventory-transfer"`
   * - `"fast-entity-transfer"`
   * - `"cursor-split"`
   * - `"stack-split"`
   * - `"inventory-split"`
   * - `"fast-entity-split"`
   * - `"toggle-filter"`
   * - `"open-item"`
   * - `"copy-inventory-filter"`
   * - `"paste-inventory-filter"`
   * - `"show-quick-panel"`
   * - `"next-quick-panel-page"`
   * - `"previous-quick-panel-page"`
   * - `"next-quick-panel-tab"`
   * - `"previous-quick-panel-tab"`
   * - `"rotate-active-quick-bars"`
   * - `"next-active-quick-bar"`
   * - `"previous-active-quick-bar"`
   * - `"quick-bar-button-1"`
   * - `"quick-bar-button-2"`
   * - `"quick-bar-button-3"`
   * - `"quick-bar-button-4"`
   * - `"quick-bar-button-5"`
   * - `"quick-bar-button-6"`
   * - `"quick-bar-button-7"`
   * - `"quick-bar-button-8"`
   * - `"quick-bar-button-9"`
   * - `"quick-bar-button-10"`
   * - `"quick-bar-button-1-secondary"`
   * - `"quick-bar-button-2-secondary"`
   * - `"quick-bar-button-3-secondary"`
   * - `"quick-bar-button-4-secondary"`
   * - `"quick-bar-button-5-secondary"`
   * - `"quick-bar-button-6-secondary"`
   * - `"quick-bar-button-7-secondary"`
   * - `"quick-bar-button-8-secondary"`
   * - `"quick-bar-button-9-secondary"`
   * - `"quick-bar-button-10-secondary"`
   * - `"action-bar-select-page-1"`
   * - `"action-bar-select-page-2"`
   * - `"action-bar-select-page-3"`
   * - `"action-bar-select-page-4"`
   * - `"action-bar-select-page-5"`
   * - `"action-bar-select-page-6"`
   * - `"action-bar-select-page-7"`
   * - `"action-bar-select-page-8"`
   * - `"action-bar-select-page-9"`
   * - `"action-bar-select-page-10"`
   * - `"copy"`
   * - `"cut"`
   * - `"paste"`
   * - `"cycle-clipboard-forwards"`
   * - `"cycle-clipboard-backwards"`
   * - `"undo"`
   * - `"redo"`
   * - `"toggle-menu"`
   * - `"toggle-map"`
   * - `"close-menu"`
   * - `"open-technology-gui"`
   * - `"production-statistics"`
   * - `"logistic-networks"`
   * - `"toggle-blueprint-library"`
   * - `"open-trains-gui"`
   * - `"open-factoriopedia"`
   * - `"back"`
   * - `"forward"`
   * - `"pause-game"`
   * - `"confirm-message"`
   * - `"previous-mod"`
   * - `"connect-train"`
   * - `"disconnect-train"`
   * - `"submit-feedback"`
   * - `"editor-next-variation"`
   * - `"editor-previous-variation"`
   * - `"editor-clone-item"`
   * - `"editor-delete-item"`
   * - `"editor-toggle-pause"`
   * - `"editor-tick-once"`
   * - `"editor-speed-up"`
   * - `"editor-speed-down"`
   * - `"editor-reset-speed"`
   * - `"editor-set-clone-brush-source"`
   * - `"editor-set-clone-brush-destination"`
   * - `"editor-switch-to-surface"`
   * - `"editor-remove-scripting-object"`
   * - `"debug-toggle-atlas-gui"`
   * - `"debug-toggle-gui-visibility"`
   * - `"debug-toggle-debug-settings"`
   * - `"debug-toggle-basic"`
   * - `"debug-reset-zoom"`
   * - `"debug-reset-zoom-2x"`
   * - `"toggle-gui-debug"`
   * - `"toggle-gui-style-view"`
   * - `"toggle-gui-shadows"`
   * - `"toggle-gui-glows"`
   * - `"open-prototypes-gui"`
   * - `"open-prototype-explorer-gui"`
   * - `"increase-ui-scale"`
   * - `"decrease-ui-scale"`
   * - `"reset-ui-scale"`
   * - `"slash-editor"`
   * - `"toggle-entity"`
   * - `"next-player-in-replay"`
   * - `"move-blueprint-absolute-grid-up"`
   * - `"move-blueprint-absolute-grid-down"`
   * - `"move-blueprint-absolute-grid-left"`
   * - `"move-blueprint-absolute-grid-right"`
   * - `"move-blueprint-entities-up"`
   * - `"move-blueprint-entities-down"`
   * - `"move-blueprint-entities-left"`
   * - `"move-blueprint-entities-right"`
   * - `"toggle-blueprint-snap-to-grid"`
   * - `"play-next-track"`
   * - `"play-previous-track"`
   * - `"pause-resume-music"`
   * - `""`: Indicates no linked game control.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LinkedGameControl.html Online documentation}
   */
  export type LinkedGameControl =
    | "move-up"
    | "move-down"
    | "move-left"
    | "move-right"
    | "alternative-gui-move-up"
    | "alternative-gui-move-down"
    | "alternative-gui-move-left"
    | "alternative-gui-move-right"
    | "open-character-gui"
    | "open-gui"
    | "confirm-gui"
    | "toggle-free-cursor"
    | "mine"
    | "build"
    | "build-ghost"
    | "super-forced-build"
    | "clear-cursor"
    | "pipette"
    | "rotate"
    | "reverse-rotate"
    | "flip-horizontal"
    | "flip-vertical"
    | "pick-items"
    | "drop-cursor"
    | "show-info"
    | "hide-tall-entities"
    | "shoot-enemy"
    | "shoot-selected"
    | "next-weapon"
    | "toggle-driving"
    | "zoom-in"
    | "zoom-out"
    | "use-item"
    | "alternative-use-item"
    | "toggle-console"
    | "copy-entity-settings"
    | "paste-entity-settings"
    | "controller-gui-logistics-tab"
    | "controller-gui-character-tab"
    | "controller-gui-crafting-tab"
    | "toggle-rail-layer"
    | "select-for-blueprint"
    | "select-for-cancel-deconstruct"
    | "select-for-super-forced-deconstruct"
    | "reverse-select"
    | "alt-reverse-select"
    | "deselect"
    | "cycle-blueprint-forwards"
    | "cycle-blueprint-backwards"
    | "focus-search"
    | "larger-terrain-building-area"
    | "smaller-terrain-building-area"
    | "remove-pole-cables"
    | "build-with-obstacle-avoidance"
    | "add-station"
    | "add-temporary-station"
    | "rename-all"
    | "fast-wait-condition"
    | "drag-map"
    | "move-tag"
    | "place-in-chat"
    | "place-ping"
    | "pin"
    | "activate-tooltip"
    | "next-surface"
    | "previous-surface"
    | "cycle-quality-up"
    | "cycle-quality-down"
    | "scroll-tooltip-up"
    | "scroll-tooltip-down"
    | "visualize-entity-fluid-segments"
    | "craft"
    | "craft-5"
    | "craft-all"
    | "cancel-craft"
    | "cancel-craft-5"
    | "cancel-craft-all"
    | "pick-item"
    | "stack-transfer"
    | "inventory-transfer"
    | "fast-entity-transfer"
    | "cursor-split"
    | "stack-split"
    | "inventory-split"
    | "fast-entity-split"
    | "toggle-filter"
    | "open-item"
    | "copy-inventory-filter"
    | "paste-inventory-filter"
    | "show-quick-panel"
    | "next-quick-panel-page"
    | "previous-quick-panel-page"
    | "next-quick-panel-tab"
    | "previous-quick-panel-tab"
    | "rotate-active-quick-bars"
    | "next-active-quick-bar"
    | "previous-active-quick-bar"
    | "quick-bar-button-1"
    | "quick-bar-button-2"
    | "quick-bar-button-3"
    | "quick-bar-button-4"
    | "quick-bar-button-5"
    | "quick-bar-button-6"
    | "quick-bar-button-7"
    | "quick-bar-button-8"
    | "quick-bar-button-9"
    | "quick-bar-button-10"
    | "quick-bar-button-1-secondary"
    | "quick-bar-button-2-secondary"
    | "quick-bar-button-3-secondary"
    | "quick-bar-button-4-secondary"
    | "quick-bar-button-5-secondary"
    | "quick-bar-button-6-secondary"
    | "quick-bar-button-7-secondary"
    | "quick-bar-button-8-secondary"
    | "quick-bar-button-9-secondary"
    | "quick-bar-button-10-secondary"
    | "action-bar-select-page-1"
    | "action-bar-select-page-2"
    | "action-bar-select-page-3"
    | "action-bar-select-page-4"
    | "action-bar-select-page-5"
    | "action-bar-select-page-6"
    | "action-bar-select-page-7"
    | "action-bar-select-page-8"
    | "action-bar-select-page-9"
    | "action-bar-select-page-10"
    | "copy"
    | "cut"
    | "paste"
    | "cycle-clipboard-forwards"
    | "cycle-clipboard-backwards"
    | "undo"
    | "redo"
    | "toggle-menu"
    | "toggle-map"
    | "close-menu"
    | "open-technology-gui"
    | "production-statistics"
    | "logistic-networks"
    | "toggle-blueprint-library"
    | "open-trains-gui"
    | "open-factoriopedia"
    | "back"
    | "forward"
    | "pause-game"
    | "confirm-message"
    | "previous-mod"
    | "connect-train"
    | "disconnect-train"
    | "submit-feedback"
    | "editor-next-variation"
    | "editor-previous-variation"
    | "editor-clone-item"
    | "editor-delete-item"
    | "editor-toggle-pause"
    | "editor-tick-once"
    | "editor-speed-up"
    | "editor-speed-down"
    | "editor-reset-speed"
    | "editor-set-clone-brush-source"
    | "editor-set-clone-brush-destination"
    | "editor-switch-to-surface"
    | "editor-remove-scripting-object"
    | "debug-toggle-atlas-gui"
    | "debug-toggle-gui-visibility"
    | "debug-toggle-debug-settings"
    | "debug-toggle-basic"
    | "debug-reset-zoom"
    | "debug-reset-zoom-2x"
    | "toggle-gui-debug"
    | "toggle-gui-style-view"
    | "toggle-gui-shadows"
    | "toggle-gui-glows"
    | "open-prototypes-gui"
    | "open-prototype-explorer-gui"
    | "increase-ui-scale"
    | "decrease-ui-scale"
    | "reset-ui-scale"
    | "slash-editor"
    | "toggle-entity"
    | "next-player-in-replay"
    | "move-blueprint-absolute-grid-up"
    | "move-blueprint-absolute-grid-down"
    | "move-blueprint-absolute-grid-left"
    | "move-blueprint-absolute-grid-right"
    | "move-blueprint-entities-up"
    | "move-blueprint-entities-down"
    | "move-blueprint-entities-left"
    | "move-blueprint-entities-right"
    | "toggle-blueprint-snap-to-grid"
    | "play-next-track"
    | "play-previous-track"
    | "pause-resume-music"
    | ""
  /**
   * ## Union members
   * - {@link LuaEntityPrototype}
   * - {@link LuaEquipmentPrototype}
   * - {@link LuaFluidPrototype}
   * - {@link LuaItemPrototype}
   * - {@link LuaRecipePrototype}
   * - {@link LuaSpaceLocationPrototype}
   * - {@link LuaTilePrototype}
   * - {@link LuaVirtualSignalPrototype}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PipetteID.html Online documentation}
   */
  export type PipetteID =
    | LuaEntityPrototype
    | LuaEquipmentPrototype
    | LuaFluidPrototype
    | LuaItemPrototype
    | LuaRecipePrototype
    | LuaSpaceLocationPrototype
    | LuaTilePrototype
    | LuaVirtualSignalPrototype
  /**
   * ## Union members
   * - `"all"`: All forces pass.
   * - `"enemy"`: Forces which will attack pass.
   * - `"ally"`: Forces which won't attack pass.
   * - `"friend"`: Forces which are friends pass.
   * - `"not-friend"`: Forces which are not friends pass.
   * - `"same"`: The same force pass.
   * - `"not-same"`: The non-same forces pass.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ForceCondition.html Online documentation}
   */
  export type ForceCondition = "all" | "enemy" | "ally" | "friend" | "not-friend" | "same" | "not-same"
  /**
   * ## Union members
   * - `"input-output"`
   * - `"input"`
   * - `"output"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidFlowDirection.html Online documentation}
   */
  export type FluidFlowDirection = "input-output" | "input" | "output"
  /**
   * ## Union members
   * - `"normal"`: 2 connections are required to be adjacent tiles next to each other on their respective directions.
   * - `"underground"`: Allows distant connection up to a certain limit. Those connections may be blocked by tiles.
   * - `"linked"`: For mods, connections between entities have to be explicitly requested by script.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PipeConnectionType.html Online documentation}
   */
  export type PipeConnectionType = "normal" | "underground" | "linked"
  export interface PipeConnectionDefinition {
    readonly connection_type: PipeConnectionType
    /**
     * The 4 cardinal direction connection points for this pipe.
     */
    readonly positions: MapPosition[]
    /**
     * The maximum tile distance this underground connection can connect.
     */
    readonly max_underground_distance?: uint32
    readonly flow_direction: FluidFlowDirection
    readonly direction: defines.direction
    readonly connection_category: string[]
    readonly hide_connection_info: boolean
    /**
     * Only provided if `connection_type` is `"linked"`.
     */
    linked_connection_id: uint32
    /**
     * Only provided if different from `direction`.
     */
    readonly alt_direction?: defines.direction
    /**
     * Only provided if different from first position inside of `positions`.
     */
    readonly alt_position?: MapPosition
  }
  /**
   * A fluid amount. The amount is stored as a fixed-size signed 64 bit integer, with 24 bits reserved for decimal precision, meaning the smallest value step is `1/2^24`.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidAmount.html Online documentation}
   */
  export type FluidAmount = double
  /**
   * Specifies how the entity will utilize this fluidbox. `input-output` should only be used for boilers in fluid heating mode.
   *
   * ## Union members
   * - `"none"`
   * - `"input"`
   * - `"input-output"`
   * - `"output"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProductionType.html Online documentation}
   */
  export type ProductionType = "none" | "input" | "input-output" | "output"
  export interface SurfaceCondition {
    readonly property: string
    readonly min: double
    readonly max: double
  }
  /**
   * A set of flags. Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
   *
   * By default, none of these flags are set.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemPrototypeFlags.html Online documentation}
   */
  export type ItemPrototypeFlags = {
    readonly [T in ItemPrototypeFlag]?: true
  }
  /**
   * A `string` specifying an item prototype flag.
   *
   * ## Union members
   * - `"draw-logistic-overlay"`: Determines whether the logistics areas of roboports should be drawn when holding this item. Used by the deconstruction planner by default.
   * - `"disable-logistic-overlay"`: Prevents the logistics areas of roboports from being drawn when holding this item.
   * - `"excluded-from-trash-unrequested"`: If this item is skipped by the trash-unrequested logic.
   * - `"excluded-from-character-lift-weight"`: Whether the rocket passenger feature skips this item when checking lift weight.
   * - `"always-show"`: Always shows the item in the logistic requests and filters GUIs (among others) even when the recipe for that item is locked.
   * - `"hide-from-bonus-gui"`: Hides the item from the bonus GUI.
   * - `"hide-from-fuel-tooltip"`: Hides the item from the tooltip that's shown when hovering over a burner inventory.
   * - `"not-stackable"`: Prevents the item from being stacked. It also prevents the item from stacking in assembling machine input slots, which can otherwise exceed the item stack size if required by the recipe. Additionally, the item does not show an item count when in the cursor.
   * - `"primary-place-result"`: Makes construction bots prefer this item when building the entity specified by its `place_result`.
   * - `"mod-openable"`: Allows the item to be opened by the player, firing the {@link OnModItemOpenedEvent on_mod_item_opened} event.
   * - `"only-in-cursor"`: Makes it so the item is deleted when clearing the cursor, instead of being put into the player's inventory. The copy-paste tools use this by default, for example.
   * - `"spawnable"`: Allows the item to be spawned by a quickbar shortcut or custom input.
   * - `"spoil-result"`
   * - `"ignore-spoil-time-modifier"`: Controls whether the spoil time ignores the spoil time modifier in the {@link DifficultySettings}.
   * - `"hide-health-bar-in-world"`
   * - `"hide-spoilage-bar-in-world"`
   * - `"no-item-on-ground-merging"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemPrototypeFlag.html Online documentation}
   */
  export type ItemPrototypeFlag =
    | "draw-logistic-overlay"
    | "disable-logistic-overlay"
    | "excluded-from-trash-unrequested"
    | "excluded-from-character-lift-weight"
    | "always-show"
    | "hide-from-bonus-gui"
    | "hide-from-fuel-tooltip"
    | "not-stackable"
    | "primary-place-result"
    | "mod-openable"
    | "only-in-cursor"
    | "spawnable"
    | "spoil-result"
    | "ignore-spoil-time-modifier"
    | "hide-health-bar-in-world"
    | "hide-spoilage-bar-in-world"
    | "no-item-on-ground-merging"
  /**
   * @see UpgradeMapperSourceWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/UpgradeMapperSource.html Online documentation}
   */
  export interface UpgradeMapperSource {
    readonly type: "item" | "entity"
    /**
     * Name of the item or entity.
     */
    readonly name?: string
    /**
     * Name of the quality prototype.
     */
    readonly quality?: string
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorStringRead
    /**
     * When upgrading modules, this defines the specific entities to apply the upgrade to. `nil` applies it to all entities.
     */
    readonly module_filter?: EntityIDFilter
  }
  /**
   * Write form of {@link UpgradeMapperSource}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/UpgradeMapperSource.html Online documentation}
   */
  export interface UpgradeMapperSourceWrite {
    readonly type: "item" | "entity"
    /**
     * Name of the item or entity.
     */
    readonly name?: string
    /**
     * Name of the quality prototype.
     */
    readonly quality?: string
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorString
    /**
     * When upgrading modules, this defines the specific entities to apply the upgrade to. `nil` applies it to all entities.
     */
    readonly module_filter?: EntityIDFilterWrite
  }
  export interface ItemStackDefinition {
    /**
     * Prototype name of the item the stack holds.
     */
    readonly name: string
    /**
     * Number of items the stack holds. Defaults to `1`.
     */
    readonly count?: ItemCountType
    /**
     * Quality of the item the stack holds. Defaults to `"normal"`.
     */
    readonly quality?: string
    /**
     * Health of the items in the stack. Defaults to `1.0`.
     */
    readonly health?: float
    /**
     * Durability of the tool items in the stack.
     */
    readonly durability?: double
    /**
     * Amount of ammo in the ammo items in the stack.
     */
    readonly ammo?: float
    /**
     * Tags of the items with tags in the stack.
     */
    readonly tags?: Tags
    /**
     * Description of the items with tags in the stack.
     */
    readonly custom_description?: LocalisedString
    /**
     * The spoil percent for this item if the item can spoil. Defaults to `0`.
     */
    readonly spoil_percent?: double
  }
  /**
   * A set of flags on a selection tool that define how entities and tiles are selected. Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
   *
   * ## Union members
   * - `"blueprint"`: Excludes entities and tiles that can't be selected for blueprinting.
   * - `"deconstruct"`: Excludes entities and tiles that can't be selected for deconstruction.
   * - `"cancel-deconstruct"`: Excludes entities that can't be selected for deconstruction cancellation.
   * - `"items"`: Selects items on the ground.
   * - `"trees"`: Selects trees.
   * - `"buildable-type"`: Selects entities which are considered a {@link LuaEntityPrototype#is_building building}, plus landmines.
   * - `"nothing"`: Selects no entities or tiles, but is useful to select an area.
   * - `"items-to-place"`: Selects entities and tiles that can be {@link LuaItemPrototype#place_result built by an item}.
   * - `"any-entity"`: Selects all entities.
   * - `"any-tile"`: Selects all tiles.
   * - `"same-force"`: Selects entities with the same force as the selecting player.
   * - `"not-same-force"`: Selects entities with a different force as the selecting player.
   * - `"friend"`: Selects entities from a {@link LuaForce#is_friend friendly} force.
   * - `"enemy"`: Selects entities from an {@link LuaForce#is_enemy enemy} force.
   * - `"upgrade"`: Excludes entities that can't be selected for upgrading.
   * - `"cancel-upgrade"`: Excludes entities that can't be selected for upgrade cancellation.
   * - `"downgrade"`: Excludes entities that can't be selected for downgrading.
   * - `"entity-with-health"`: Selects entities that are {@link LuaEntity#is_entity_with_health entities with health}.
   * - `"is-military-target"`: Selects entities that are {@link LuaEntity#is_military_target military targets}.
   * - `"entity-with-owner"`: Selects entities that are {@link LuaEntity#is_entity_with_owner entities with owner}.
   * - `"avoid-rolling-stock"`: Selects entities that are not `rolling-stock`s.
   * - `"avoid-vehicle"`
   * - `"controllable"`
   * - `"controllable-add"`
   * - `"controllable-remove"`
   * - `"entity-ghost"`: Selects entities that are `entity-ghost`s.
   * - `"tile-ghost"`: Selects entities that are `tile-ghost`s.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SelectionModeFlags.html Online documentation}
   */
  export interface SelectionModeFlags {
    /**
     * Excludes entities and tiles that can't be selected for blueprinting.
     */
    readonly "blueprint"?: true
    /**
     * Excludes entities and tiles that can't be selected for deconstruction.
     */
    readonly "deconstruct"?: true
    /**
     * Excludes entities that can't be selected for deconstruction cancellation.
     */
    readonly "cancel-deconstruct"?: true
    /**
     * Selects items on the ground.
     */
    readonly "items"?: true
    /**
     * Selects trees.
     */
    readonly "trees"?: true
    /**
     * Selects entities which are considered a {@link LuaEntityPrototype#is_building building}, plus landmines.
     */
    readonly "buildable-type"?: true
    /**
     * Selects no entities or tiles, but is useful to select an area.
     */
    readonly "nothing"?: true
    /**
     * Selects entities and tiles that can be {@link LuaItemPrototype#place_result built by an item}.
     */
    readonly "items-to-place"?: true
    /**
     * Selects all entities.
     */
    readonly "any-entity"?: true
    /**
     * Selects all tiles.
     */
    readonly "any-tile"?: true
    /**
     * Selects entities with the same force as the selecting player.
     */
    readonly "same-force"?: true
    /**
     * Selects entities with a different force as the selecting player.
     */
    readonly "not-same-force"?: true
    /**
     * Selects entities from a {@link LuaForce#is_friend friendly} force.
     */
    readonly "friend"?: true
    /**
     * Selects entities from an {@link LuaForce#is_enemy enemy} force.
     */
    readonly "enemy"?: true
    /**
     * Excludes entities that can't be selected for upgrading.
     */
    readonly "upgrade"?: true
    /**
     * Excludes entities that can't be selected for upgrade cancellation.
     */
    readonly "cancel-upgrade"?: true
    /**
     * Excludes entities that can't be selected for downgrading.
     */
    readonly "downgrade"?: true
    /**
     * Selects entities that are {@link LuaEntity#is_entity_with_health entities with health}.
     */
    readonly "entity-with-health"?: true
    /**
     * Selects entities that are {@link LuaEntity#is_military_target military targets}.
     */
    readonly "is-military-target"?: true
    /**
     * Selects entities that are {@link LuaEntity#is_entity_with_owner entities with owner}.
     */
    readonly "entity-with-owner"?: true
    /**
     * Selects entities that are not `rolling-stock`s.
     */
    readonly "avoid-rolling-stock"?: true
    readonly "avoid-vehicle"?: true
    readonly "controllable"?: true
    readonly "controllable-add"?: true
    readonly "controllable-remove"?: true
    /**
     * Selects entities that are `entity-ghost`s.
     */
    readonly "entity-ghost"?: true
    /**
     * Selects entities that are `tile-ghost`s.
     */
    readonly "tile-ghost"?: true
  }
  export interface BaseCapsuleAction {
    readonly type: "throw" | "equipment-remote" | "use-on-self" | "artillery-remote" | "destroy-cliffs"
  }
  /**
   * `"throw"` variant of {@link CapsuleAction}.
   */
  export interface ThrowCapsuleAction extends BaseCapsuleAction {
    readonly type: "throw"
    readonly attack_parameters: AttackParameters
    /**
     * Whether using the capsule consumes an item from the stack.
     */
    readonly uses_stack: boolean
  }
  /**
   * `"equipment-remote"` variant of {@link CapsuleAction}.
   */
  export interface EquipmentRemoteCapsuleAction extends BaseCapsuleAction {
    readonly type: "equipment-remote"
    /**
     * Name of the {@link LuaEquipmentPrototype}.
     */
    readonly equipment: string
  }
  /**
   * `"use-on-self"` variant of {@link CapsuleAction}.
   */
  export interface UseOnSelfCapsuleAction extends BaseCapsuleAction {
    readonly type: "use-on-self"
    readonly attack_parameters: AttackParameters
  }
  /**
   * `"artillery-remote"` variant of {@link CapsuleAction}.
   */
  export interface ArtilleryRemoteCapsuleAction extends BaseCapsuleAction {
    readonly type: "artillery-remote"
    /**
     * Name of the {@link LuaEntityPrototype flare prototype}.
     */
    readonly flare: string
  }
  /**
   * `"destroy-cliffs"` variant of {@link CapsuleAction}.
   */
  export interface DestroyCliffsCapsuleAction extends BaseCapsuleAction {
    readonly type: "destroy-cliffs"
    readonly attack_parameters: AttackParameters
    readonly radius: float
    readonly timeout: uint32
  }
  /**
   * Other attributes may be specified depending on `type`:
   * - `"throw"`: {@link ThrowCapsuleAction}
   * - `"equipment-remote"`: {@link EquipmentRemoteCapsuleAction}
   * - `"use-on-self"`: {@link UseOnSelfCapsuleAction}
   * - `"artillery-remote"`: {@link ArtilleryRemoteCapsuleAction}
   * - `"destroy-cliffs"`: {@link DestroyCliffsCapsuleAction}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CapsuleAction.html Online documentation}
   */
  export type CapsuleAction =
    | ThrowCapsuleAction
    | EquipmentRemoteCapsuleAction
    | UseOnSelfCapsuleAction
    | ArtilleryRemoteCapsuleAction
    | DestroyCliffsCapsuleAction
  /**
   * ## Union members
   * - `"none"`
   * - `"whitelist"`
   * - `"blacklist"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PrototypeFilterMode.html Online documentation}
   */
  export type PrototypeFilterMode = "none" | "whitelist" | "blacklist"
  export interface SpoilToTriggerResult {
    /**
     * The trigger items that are run.
     */
    readonly trigger: TriggerItem[]
    /**
     * The trigger runs (count-in-stack / items_per_trigger) times; rounded up.
     */
    readonly items_per_trigger: uint32
  }
  export interface UpgradeMapperDestination {
    readonly type: "item" | "entity"
    /**
     * Name of the item or entity.
     */
    readonly name?: string
    /**
     * Name of the quality prototype.
     */
    readonly quality?: string
    /**
     * When upgrading modules, this defines the maximum number of this module to be installed in the destination entity. `0` or `nil` means no limit.
     */
    readonly module_limit?: uint16
    /**
     * When upgrading entities, this defines explicit modules to be installed in the destination entity. Lists empty slots as `{}`.
     */
    readonly module_slots?: BlueprintItemIDAndQualityIDPair[]
  }
  /**
   * Target type of an {@link AmmoType}.
   *
   * ## Union members
   * - `"entity"`: Fires at an entity.
   * - `"position"`: Fires directly at a position.
   * - `"direction"`: Fires in a direction.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TargetType.html Online documentation}
   */
  export type TargetType = "entity" | "position" | "direction"
  export interface AmmoType {
    readonly action?: TriggerItem[]
    readonly target_type: TargetType
    /**
     * When `true`, the gun will be able to shoot even when the target is out of range. Only applies when `target_type` is `position`. The gun will fire at the maximum range in the direction of the target position. Defaults to `false`.
     */
    readonly clamp_position?: boolean
    /**
     * Energy consumption of a single shot, if applicable. Defaults to `0`.
     */
    readonly energy_consumption?: double
    readonly range_modifier?: double
    readonly cooldown_modifier?: double
    readonly consumption_modifier?: float
    /**
     * The entity prototype filter names.
     */
    readonly target_filter?: string[]
  }
  /**
   * @see BlueprintItemFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintItemFilter.html Online documentation}
   */
  export interface BlueprintItemFilter {
    readonly index: uint32
    /**
     * The item.
     */
    readonly name?: LuaItemPrototype
    /**
     * The quality.
     */
    readonly quality?: LuaQualityPrototype
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorStringRead
  }
  /**
   * Write form of {@link BlueprintItemFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintItemFilter.html Online documentation}
   */
  export interface BlueprintItemFilterWrite {
    readonly index: uint32
    /**
     * The item.
     */
    readonly name?: ItemID
    /**
     * The quality.
     */
    readonly quality?: QualityID
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorString
  }
  /**
   * @see BlueprintInventoryWithFiltersWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintInventoryWithFilters.html Online documentation}
   */
  export interface BlueprintInventoryWithFilters {
    readonly bar?: ItemStackIndex
    readonly filters?: BlueprintItemFilter[]
  }
  /**
   * Write form of {@link BlueprintInventoryWithFilters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintInventoryWithFilters.html Online documentation}
   */
  export interface BlueprintInventoryWithFiltersWrite {
    readonly bar?: ItemStackIndex
    readonly filters?: readonly BlueprintItemFilterWrite[]
  }
  export type BlueprintInventory = table
  export interface SpacePlatformTileDefinition {
    readonly tile: LuaTilePrototype
    readonly position: TilePosition
  }
  export interface MineableProperties {
    /**
     * Is this entity mineable at all?
     */
    readonly minable: boolean
    /**
     * Energy required to mine an entity.
     */
    readonly mining_time: double
    readonly transfer_entity_health_to_products: boolean
    /**
     * Prototype name of the particle produced when mining this entity. Will only be present if this entity produces any particle during mining.
     */
    readonly mining_particle?: string
    /**
     * Products obtained by mining this entity.
     */
    readonly products?: Product[]
    /**
     * The required fluid amount if any.
     */
    readonly fluid_amount?: double
    /**
     * The prototype name of the required fluid if any.
     */
    readonly required_fluid?: string
    /**
     * The mining trigger if any.
     */
    readonly mining_trigger?: TriggerItem[]
  }
  export interface UndoRedoEquipmentSettings {
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly power_production?: double
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly power_usage?: double
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly buffer_size?: double
    /**
     * Only used for equipment of type `"generator-equipment"` that has a burner energy source.
     */
    readonly burner_fuel_inventory?: BlueprintInventoryWithFilters
  }
  export interface UndoRedoEquipment {
    readonly id: LuaEquipmentPrototype
    readonly position: EquipmentPosition
    readonly settings: UndoRedoEquipmentSettings
  }
  /**
   * @see BlueprintEquipmentWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintEquipment.html Online documentation}
   */
  export interface BlueprintEquipment {
    readonly equipment: LuaEquipmentPrototype
    readonly position: EquipmentPosition
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly power_production?: double
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly power_usage?: double
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly buffer_size?: double
    /**
     * Only used for equipment of type `"generator-equipment"` that has a burner energy source.
     */
    readonly burner_fuel_inventory?: BlueprintInventoryWithFilters
  }
  /**
   * Write form of {@link BlueprintEquipment}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintEquipment.html Online documentation}
   */
  export interface BlueprintEquipmentWrite {
    readonly equipment: EquipmentWithQualityID
    readonly position: EquipmentPosition | EquipmentPositionArray
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly power_production?: double
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly power_usage?: double
    /**
     * Only used for equipment of type `"electric-energy-interface-equipment"`.
     */
    readonly buffer_size?: double
    /**
     * Only used for equipment of type `"generator-equipment"` that has a burner energy source.
     */
    readonly burner_fuel_inventory?: BlueprintInventoryWithFiltersWrite
  }
  /**
   * Position inside an equipment grid. This uses the same format as {@link MapPosition}, meaning it can be specified either with or without explicit keys.
   * @see EquipmentPositionArray
   * @example
   * -- Explicit definition
   * {x = 5, y = 2}
   * {y = 2, x = 5}
   * @example
   * -- Shorthand
   * {1, 2}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentPosition.html Online documentation}
   */
  export interface EquipmentPosition {
    readonly x: int32
    readonly y: int32
  }
  /**
   * Array form of {@link EquipmentPosition}.
   * @see EquipmentPosition
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentPosition.html Online documentation}
   */
  export type EquipmentPositionArray = readonly [int32, int32]
  /**
   * @see MapEditorSettingWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapEditorSetting.html Online documentation}
   */
  export interface MapEditorSetting {
    readonly position?: MapPosition
    readonly inventory_size: ItemStackIndex
    readonly gun_inventory_size: ItemStackIndex
    /**
     * Must be >= 0.34375.
     */
    readonly movement_speed: double
    /**
     * Must be >= 0.34375.
     */
    readonly base_movement_speed: double
    readonly item_pickup_distance: double
    readonly loot_pickup_distance: double
    readonly mining_speed: double
    readonly enable_flash_light: boolean
    readonly adjust_speed_based_off_zoom: boolean
    readonly render_as_day: boolean
    readonly instant_blueprint_building: boolean
    readonly instant_deconstruction: boolean
    readonly instant_upgrading: boolean
    readonly instant_rail_planner: boolean
    readonly show_status_icons: boolean
    readonly show_hidden_entities: boolean
    readonly show_entity_tags: boolean
    readonly show_entity_health_bars: boolean
    readonly show_additional_entity_info_gui: boolean
    readonly generate_neighbor_chunks: boolean
    readonly fill_built_entity_energy_buffers: boolean
    readonly show_character_tab_in_controller_gui: boolean
    readonly show_infinity_filters_in_controller_gui: boolean
    readonly placed_corpses_never_expire: boolean
    readonly ignore_tile_conditions: boolean
  }
  /**
   * Write form of {@link MapEditorSetting}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapEditorSetting.html Online documentation}
   */
  export interface MapEditorSettingWrite {
    readonly position?: MapPosition | MapPositionArray
    readonly inventory_size: ItemStackIndex
    readonly gun_inventory_size: ItemStackIndex
    /**
     * Must be >= 0.34375.
     */
    readonly movement_speed: double
    /**
     * Must be >= 0.34375.
     */
    readonly base_movement_speed: double
    readonly item_pickup_distance: double
    readonly loot_pickup_distance: double
    readonly mining_speed: double
    readonly enable_flash_light: boolean
    readonly adjust_speed_based_off_zoom: boolean
    readonly render_as_day: boolean
    readonly instant_blueprint_building: boolean
    readonly instant_deconstruction: boolean
    readonly instant_upgrading: boolean
    readonly instant_rail_planner: boolean
    readonly show_status_icons: boolean
    readonly show_hidden_entities: boolean
    readonly show_entity_tags: boolean
    readonly show_entity_health_bars: boolean
    readonly show_additional_entity_info_gui: boolean
    readonly generate_neighbor_chunks: boolean
    readonly fill_built_entity_energy_buffers: boolean
    readonly show_character_tab_in_controller_gui: boolean
    readonly show_infinity_filters_in_controller_gui: boolean
    readonly placed_corpses_never_expire: boolean
    readonly ignore_tile_conditions: boolean
  }
  /**
   * An actual signal transmitted by the network.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Signal.html Online documentation}
   */
  export interface Signal {
    /**
     * ID of the signal.
     */
    readonly signal: SignalID
    /**
     * Value of the signal.
     */
    readonly count: int32
  }
  /**
   * @see DisplayPanelMessageDefinitionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DisplayPanelMessageDefinition.html Online documentation}
   */
  export interface DisplayPanelMessageDefinition {
    /**
     * The message to show.
     */
    readonly text: string
    /**
     * The icon to show alongside the message.
     */
    readonly icon: SignalID
    /**
     * The circuit condition under which to show the message.
     */
    readonly condition: CircuitConditionDefinition
  }
  /**
   * Write form of {@link DisplayPanelMessageDefinition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DisplayPanelMessageDefinition.html Online documentation}
   */
  export interface DisplayPanelMessageDefinitionWrite {
    /**
     * The message to show.
     */
    readonly text: string
    /**
     * The icon to show alongside the message.
     */
    readonly icon: SignalIDWrite
    /**
     * The circuit condition under which to show the message.
     */
    readonly condition: CircuitConditionDefinitionWrite
  }
  export interface CircuitNetworkSelection {
    /**
     * Defaults to `true`.
     */
    readonly red?: boolean
    /**
     * Defaults to `true`.
     */
    readonly green?: boolean
  }
  /**
   * @see CircuitConditionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CircuitCondition.html Online documentation}
   */
  export interface CircuitCondition {
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    readonly comparator?: ComparatorStringRead
    /**
     * Defaults to blank.
     */
    readonly first_signal?: SignalID
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    readonly second_signal?: SignalID
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    readonly constant?: int32
  }
  /**
   * Write form of {@link CircuitCondition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CircuitCondition.html Online documentation}
   */
  export interface CircuitConditionWrite {
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    readonly comparator?: ComparatorString
    /**
     * Defaults to blank.
     */
    readonly first_signal?: SignalIDWrite
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    readonly second_signal?: SignalIDWrite
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    readonly constant?: int32
  }
  /**
   * @see SignalIDWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SignalID.html Online documentation}
   */
  export interface SignalID {
    /**
     * The type of the signal. If the type is `"item"`, this will be `nil` when reading.
     */
    readonly type?: SignalIDType
    /**
     * Name of the prototype.
     */
    readonly name?: string
    /**
     * The prototype name of the signal's quality. Defaults to `normal`.
     */
    readonly quality?: LuaQualityPrototype
  }
  /**
   * Write form of {@link SignalID}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SignalID.html Online documentation}
   */
  export interface SignalIDWrite {
    /**
     * The type of the signal. If the type is `"item"`, this will be `nil` when reading.
     */
    readonly type?: SignalIDType
    /**
     * Name of the prototype.
     */
    readonly name?: string
    /**
     * The prototype name of the signal's quality. Defaults to `normal`.
     */
    readonly quality?: QualityID
  }
  export interface SignalIDBase {
    /**
     * The type of the signal. If the type is `"item"`, this will be `nil` when reading.
     */
    readonly type?: SignalIDType
    /**
     * Name of the prototype.
     */
    readonly name?: string
  }
  /**
   * ## Union members
   * - `"item"`
   * - `"fluid"`
   * - `"virtual"`
   * - `"entity"`
   * - `"recipe"`
   * - `"space-location"`
   * - `"asteroid-chunk"`
   * - `"quality"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SignalIDType.html Online documentation}
   */
  export type SignalIDType =
    "item" | "fluid" | "virtual" | "entity" | "recipe" | "space-location" | "asteroid-chunk" | "quality"
  /**
   * @see DeciderCombinatorParametersWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorParameters.html Online documentation}
   */
  export interface DeciderCombinatorParameters {
    /**
     * List of conditions.
     */
    readonly conditions: DeciderCombinatorCondition[]
    /**
     * List of outputs.
     */
    readonly outputs: DeciderCombinatorOutput[]
    /**
     * List of else-outputs.
     */
    readonly else_outputs: DeciderCombinatorOutput[]
  }
  /**
   * Write form of {@link DeciderCombinatorParameters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorParameters.html Online documentation}
   */
  export interface DeciderCombinatorParametersWrite {
    /**
     * List of conditions.
     */
    readonly conditions: readonly DeciderCombinatorConditionWrite[]
    /**
     * List of outputs.
     */
    readonly outputs: readonly DeciderCombinatorOutputWrite[]
    /**
     * List of else-outputs.
     */
    readonly else_outputs: readonly DeciderCombinatorOutputWrite[]
  }
  /**
   * @see DeciderCombinatorConditionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorCondition.html Online documentation}
   */
  export interface DeciderCombinatorCondition {
    /**
     * Defaults to blank
     */
    readonly first_signal?: SignalID
    /**
     * Which circuit networks (red/green) to read `first_signal` from. Defaults to both.
     */
    readonly first_signal_networks?: CircuitNetworkSelection
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    readonly second_signal?: SignalID
    /**
     * Which circuit networks (red/green) to read `second_signal` from. Defaults to both.
     */
    readonly second_signal_networks?: CircuitNetworkSelection
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    readonly constant?: int32
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    readonly comparator?: ComparatorStringRead
    /**
     * Tells how this condition is compared with the preceding conditions in the corresponding `conditions` array. Defaults to `"or"`.
     */
    readonly compare_type?: "and" | "or"
  }
  /**
   * Write form of {@link DeciderCombinatorCondition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorCondition.html Online documentation}
   */
  export interface DeciderCombinatorConditionWrite {
    /**
     * Defaults to blank
     */
    readonly first_signal?: SignalIDWrite
    /**
     * Which circuit networks (red/green) to read `first_signal` from. Defaults to both.
     */
    readonly first_signal_networks?: CircuitNetworkSelection
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    readonly second_signal?: SignalIDWrite
    /**
     * Which circuit networks (red/green) to read `second_signal` from. Defaults to both.
     */
    readonly second_signal_networks?: CircuitNetworkSelection
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    readonly constant?: int32
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    readonly comparator?: ComparatorString
    /**
     * Tells how this condition is compared with the preceding conditions in the corresponding `conditions` array. Defaults to `"or"`.
     */
    readonly compare_type?: "and" | "or"
  }
  /**
   * @see DeciderCombinatorOutputWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorOutput.html Online documentation}
   */
  export interface DeciderCombinatorOutput {
    /**
     * Specifies a signal to output.
     */
    readonly signal: SignalID
    /**
     * Defaults to `true`. When `false`, will output the value from `constant` for the given `output_signal`.
     */
    readonly copy_count_from_input?: boolean
    /**
     * The value to output when not copying input. Defaults to `1`.
     */
    readonly constant?: int32
    /**
     * Sets which input network to read the value of `signal` from if `copy_count_from_input` is `true`. Defaults to both.
     */
    readonly networks?: CircuitNetworkSelection
  }
  /**
   * Write form of {@link DeciderCombinatorOutput}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorOutput.html Online documentation}
   */
  export interface DeciderCombinatorOutputWrite {
    /**
     * Specifies a signal to output.
     */
    readonly signal: SignalIDWrite
    /**
     * Defaults to `true`. When `false`, will output the value from `constant` for the given `output_signal`.
     */
    readonly copy_count_from_input?: boolean
    /**
     * The value to output when not copying input. Defaults to `1`.
     */
    readonly constant?: int32
    /**
     * Sets which input network to read the value of `signal` from if `copy_count_from_input` is `true`. Defaults to both.
     */
    readonly networks?: CircuitNetworkSelection
  }
  /**
   * @see ArithmeticCombinatorParametersWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArithmeticCombinatorParameters.html Online documentation}
   */
  export interface ArithmeticCombinatorParameters {
    /**
     * First signal to use in an operation. If not specified, the second argument will be the value of `first_constant`.
     */
    readonly first_signal?: SignalID
    /**
     * Which circuit networks (red/green) to read `first_signal` from. Defaults to both.
     */
    readonly first_signal_networks?: CircuitNetworkSelection
    /**
     * Constant to use as the first argument of the operation. Has no effect when `first_signal` is set. Defaults to `0`.
     */
    readonly first_constant?: int32
    /**
     * When not specified, defaults to `"*"`.
     */
    readonly operation?: ArithmeticCombinatorParameterOperation
    /**
     * Second signal to use in an operation. If not specified, the second argument will be the value of `second_constant`.
     */
    readonly second_signal?: SignalID
    /**
     * Which circuit networks (red/green) to read `second_signal` from. Defaults to both.
     */
    readonly second_signal_networks?: CircuitNetworkSelection
    /**
     * Constant to use as the second argument of the operation. Has no effect when `second_signal` is set. Defaults to `0`.
     */
    readonly second_constant?: int32
    /**
     * Specifies the signal to output.
     */
    readonly output_signal?: SignalID
  }
  /**
   * Write form of {@link ArithmeticCombinatorParameters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArithmeticCombinatorParameters.html Online documentation}
   */
  export interface ArithmeticCombinatorParametersWrite {
    /**
     * First signal to use in an operation. If not specified, the second argument will be the value of `first_constant`.
     */
    readonly first_signal?: SignalIDWrite
    /**
     * Which circuit networks (red/green) to read `first_signal` from. Defaults to both.
     */
    readonly first_signal_networks?: CircuitNetworkSelection
    /**
     * Constant to use as the first argument of the operation. Has no effect when `first_signal` is set. Defaults to `0`.
     */
    readonly first_constant?: int32
    /**
     * When not specified, defaults to `"*"`.
     */
    readonly operation?: ArithmeticCombinatorParameterOperation
    /**
     * Second signal to use in an operation. If not specified, the second argument will be the value of `second_constant`.
     */
    readonly second_signal?: SignalIDWrite
    /**
     * Which circuit networks (red/green) to read `second_signal` from. Defaults to both.
     */
    readonly second_signal_networks?: CircuitNetworkSelection
    /**
     * Constant to use as the second argument of the operation. Has no effect when `second_signal` is set. Defaults to `0`.
     */
    readonly second_constant?: int32
    /**
     * Specifies the signal to output.
     */
    readonly output_signal?: SignalIDWrite
  }
  /**
   * ## Union members
   * - `"*"`
   * - `"/"`
   * - `"+"`
   * - `"-"`
   * - `"%"`
   * - `"^"`
   * - `"<<"`
   * - `">>"`
   * - `"AND"`
   * - `"OR"`
   * - `"XOR"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArithmeticCombinatorParameterOperation.html Online documentation}
   */
  export type ArithmeticCombinatorParameterOperation =
    "*" | "/" | "+" | "-" | "%" | "^" | "<<" | ">>" | "AND" | "OR" | "XOR"
  export interface BaseSelectorCombinatorParameters {
    /**
     * Defaults to `"select"`.
     */
    readonly operation?: SelectorCombinatorParameterOperation
  }
  /**
   * `"select"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface SelectSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "select"
    /**
     * Whether the maximum value is used. Defaults to `true`.
     */
    readonly select_max?: boolean
    /**
     * The signal to use, if any.
     */
    readonly index_signal?: SignalID
    /**
     * The signal index to use if not using a specific `index_signal`. Defaults to `0`.
     */
    readonly index_constant?: int32
    /**
     * Defaults to `"="`.
     */
    readonly index_comparator?: ComparatorStringRead
  }
  export interface SelectSelectorCombinatorParametersWrite extends BaseSelectorCombinatorParameters {
    readonly operation: "select"
    /**
     * Whether the maximum value is used. Defaults to `true`.
     */
    readonly select_max?: boolean
    /**
     * The signal to use, if any.
     */
    readonly index_signal?: SignalIDWrite
    /**
     * The signal index to use if not using a specific `index_signal`. Defaults to `0`.
     */
    readonly index_constant?: int32
    /**
     * Defaults to `"="`.
     */
    readonly index_comparator?: ComparatorString
  }
  /**
   * `"count"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface CountSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "count"
    /**
     * The signal to emit.
     */
    readonly count_signal?: SignalID
  }
  export interface CountSelectorCombinatorParametersWrite extends BaseSelectorCombinatorParameters {
    readonly operation: "count"
    /**
     * The signal to emit.
     */
    readonly count_signal?: SignalIDWrite
  }
  /**
   * `"random"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface RandomSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "random"
    /**
     * Defaults to `0`.
     */
    readonly random_update_interval?: uint32
  }
  /**
   * `"quality-filter"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface QualityFilterSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "quality-filter"
    /**
     * The quality condition to use. Defaults to `null`.
     */
    readonly quality_filter?: QualityCondition
  }
  export interface QualityFilterSelectorCombinatorParametersWrite extends BaseSelectorCombinatorParameters {
    readonly operation: "quality-filter"
    /**
     * The quality condition to use. Defaults to `null`.
     */
    readonly quality_filter?: QualityConditionWrite
  }
  /**
   * `"quality-transfer"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface QualityTransferSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "quality-transfer"
    /**
     * Defaults to `false`.
     */
    readonly select_quality_from_signal?: boolean
    readonly quality_source_static?: BlueprintQualityID
    readonly quality_source_signal?: SignalIDBase
    readonly quality_destination_signal: SignalID
  }
  export interface QualityTransferSelectorCombinatorParametersWrite extends BaseSelectorCombinatorParameters {
    readonly operation: "quality-transfer"
    /**
     * Defaults to `false`.
     */
    readonly select_quality_from_signal?: boolean
    readonly quality_source_static?: BlueprintQualityID
    readonly quality_source_signal?: SignalIDBase
    readonly quality_destination_signal: SignalIDWrite
  }
  /**
   * `"time"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface TimeSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "time"
    /**
     * ;
     */
    readonly game_tick_signal?: SignalID
    /**
     * ;
     */
    readonly day_tick_signal?: SignalID
    /**
     * ;
     */
    readonly day_length_signal?: SignalID
  }
  export interface TimeSelectorCombinatorParametersWrite extends BaseSelectorCombinatorParameters {
    readonly operation: "time"
    /**
     * ;
     */
    readonly game_tick_signal?: SignalIDWrite
    /**
     * ;
     */
    readonly day_tick_signal?: SignalIDWrite
    /**
     * ;
     */
    readonly day_length_signal?: SignalIDWrite
  }
  /**
   * `"quality-select"` variant of {@link SelectorCombinatorParameters}.
   */
  export interface QualitySelectSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "quality-select"
    /**
     * Defaults to `true`.
     */
    readonly select_highest_quality?: boolean
  }
  /**
   * Variants of {@link SelectorCombinatorParameters} with no additional attributes.
   */
  export interface OtherSelectorCombinatorParameters extends BaseSelectorCombinatorParameters {
    readonly operation: "rocket-capacity" | "stack-size"
  }
  /**
   * Other attributes may be specified depending on `operation`:
   * - `"select"`: {@link SelectSelectorCombinatorParameters}
   * - `"count"`: {@link CountSelectorCombinatorParameters}
   * - `"random"`: {@link RandomSelectorCombinatorParameters}
   * - `"quality-filter"`: {@link QualityFilterSelectorCombinatorParameters}
   * - `"quality-transfer"`: {@link QualityTransferSelectorCombinatorParameters}
   * - `"time"`: {@link TimeSelectorCombinatorParameters}
   * - `"quality-select"`: {@link QualitySelectSelectorCombinatorParameters}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SelectorCombinatorParameters.html Online documentation}
   */
  export type SelectorCombinatorParameters =
    | SelectSelectorCombinatorParameters
    | CountSelectorCombinatorParameters
    | RandomSelectorCombinatorParameters
    | QualityFilterSelectorCombinatorParameters
    | QualityTransferSelectorCombinatorParameters
    | TimeSelectorCombinatorParameters
    | QualitySelectSelectorCombinatorParameters
    | OtherSelectorCombinatorParameters
  /**
   * Write form of {@link SelectorCombinatorParameters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SelectorCombinatorParameters.html Online documentation}
   */
  export type SelectorCombinatorParametersWrite =
    | SelectSelectorCombinatorParametersWrite
    | CountSelectorCombinatorParametersWrite
    | RandomSelectorCombinatorParameters
    | QualityFilterSelectorCombinatorParametersWrite
    | QualityTransferSelectorCombinatorParametersWrite
    | TimeSelectorCombinatorParametersWrite
    | QualitySelectSelectorCombinatorParameters
    | OtherSelectorCombinatorParameters
  /**
   * ## Union members
   * - `"select"`
   * - `"count"`
   * - `"random"`
   * - `"quality-transfer"`
   * - `"rocket-capacity"`
   * - `"stack-size"`
   * - `"quality-filter"`
   * - `"time"`
   * - `"quality-select"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SelectorCombinatorParameterOperation.html Online documentation}
   */
  export type SelectorCombinatorParameterOperation =
    | "select"
    | "count"
    | "random"
    | "quality-transfer"
    | "rocket-capacity"
    | "stack-size"
    | "quality-filter"
    | "time"
    | "quality-select"
  export interface SpaceConnectionAsteroidSpawnDefinition {
    /**
     * `asteroid-chunk` or `entity`
     */
    readonly type: "asteroid-chunk" | "entity"
    /**
     * The asteroid chunk or entity name.
     */
    readonly asteroid: string
    readonly spawn_points: SpaceConnectionAsteroidSpawnPoint[]
  }
  export interface SpaceConnectionAsteroidSpawnPoint {
    readonly probability: double
    readonly speed: double
    readonly distance: double
  }
  export interface SpaceLocationAsteroidSpawnDefinition {
    /**
     * `asteroid-chunk` or `entity`
     */
    readonly type: "asteroid-chunk" | "entity"
    /**
     * The asteroid chunk or entity name.
     */
    readonly asteroid: string
    readonly probability: double
    readonly speed: double
    readonly angle_when_stopped: float
  }
  /**
   * Returns one of the subtypes, depending on the value of `type`.
   *
   * ## Union members
   * - {@link ItemProduct}: Returned when the `type` is `"item"`.
   * - {@link FluidProduct}: Returned when the `type` is `"fluid"`.
   * @example
   * -- Products of the "steel-chest" recipe (an array of Product)
   * {{type="item", name="steel-chest", amount=1}}
   * @example
   * -- Products of the "advanced-oil-processing" recipe
   * {
   *   {type = "fluid", name = "heavy-oil", amount = 25},
   *   {type = "fluid", name = "light-oil", amount = 45},
   *   {type = "fluid", name = "petroleum-gas", amount = 55}
   * }
   * @example
   * -- What a custom recipe would look like that had a probability of 0.5 to return a
   * -- minimum amount of 1 and a maximum amount of 5
   * {{type="item", name="custom-item", independent_probability=0.5, amount_min=1, amount_max=5}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Product.html Online documentation}
   */
  export type Product = ItemProduct | FluidProduct
  export interface SharedProbabilityDefinition {
    /**
     * Lower end of the range of shared roll values that will allow product to be given. Must be >= `0` and <= `max`.
     */
    readonly min: double
    /**
     * Upper end of the range of shared roll values that will allow product to be given. Must be >= `min` and <= `1`.
     */
    readonly max: double
  }
  /**
   * @example
   * -- Products of the "steel-chest" recipe (an array of Product)
   * {{type="item", name="steel-chest", amount=1}}
   * @example
   * -- What a custom recipe would look like that had a probability of 0.5 to return a
   * -- minimum amount of 1 and a maximum amount of 5
   * {{type="item", name="custom-item", independent_probability=0.5, amount_min=1, amount_max=5}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemProduct.html Online documentation}
   */
  export interface ItemProduct {
    readonly type: "item"
    /**
     * Prototype name of the result.
     */
    readonly name: string
    /**
     * Amount of the item to give. If not returned, `amount_min` and `amount_max` will be present instead.
     */
    readonly amount?: uint16
    /**
     * Minimal amount of the item to give. Not returned if `amount` is returned.
     */
    readonly amount_min?: uint16
    /**
     * Maximum amount of the item to give. Not returned if `amount` is returned.
     */
    readonly amount_max?: uint16
    /**
     * A value in range `[0, 1]`. Item is only given with this probability; otherwise no product is produced.
     */
    readonly independent_probability: double
    readonly shared_probability: SharedProbabilityDefinition
    /**
     * How much of this product is ignored by statistics.
     */
    readonly ignored_by_stats?: uint16
    /**
     * How much of this product is ignored by productivity.
     */
    readonly ignored_by_productivity?: uint16
    /**
     * Probability that a craft will yield one additional product. Also applies to bonus crafts caused by productivity.
     */
    readonly extra_count_fraction?: float
    readonly percent_spoiled?: float
    readonly always_fresh?: boolean
    readonly reset_freshness_on_craft?: boolean
    readonly quality_min?: LuaQualityPrototype
    readonly quality_max?: LuaQualityPrototype
    readonly quality_change?: int8
    readonly affected_by_quality: boolean
  }
  /**
   * @example
   * -- Products of the "advanced-oil-processing" recipe
   * {{type="fluid", name="heavy-oil", amount=1},
   *   {type="fluid", name="light-oil", amount=4.5},
   *   {type="fluid", name="petroleum-gas", amount=5.5}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidProduct.html Online documentation}
   */
  export interface FluidProduct {
    readonly type: "fluid"
    /**
     * Prototype name of the result.
     */
    readonly name: string
    /**
     * Amount of the fluid to give. If not returned, `amount_min` and `amount_max` will be present instead.
     */
    readonly amount?: double
    /**
     * Minimal amount of the fluid to give. Not returned if `amount` is returned.
     */
    readonly amount_min?: double
    /**
     * Maximum amount of the fluid to give. Not returned if `amount` is returned.
     */
    readonly amount_max?: double
    /**
     * A value in range `[0, 1]`. Fluid is only given with this probability; otherwise no product is produced.
     */
    readonly independent_probability: double
    readonly shared_probability: SharedProbabilityDefinition
    /**
     * How much of this product is ignored by statistics.
     */
    readonly ignored_by_stats?: double
    /**
     * How much of this product is ignored by productivity.
     */
    readonly ignored_by_productivity?: double
    /**
     * The fluid temperature of this product.
     */
    readonly temperature?: float
    readonly fluidbox_index?: uint32
  }
  /**
   * @see BlueprintScheduleRecordWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintScheduleRecord.html Online documentation}
   */
  export interface BlueprintScheduleRecord {
    /**
     * Name of the station.
     */
    readonly station?: string
    readonly wait_conditions?: WaitCondition[]
    readonly temporary?: boolean
    readonly created_by_interrupt?: boolean
    readonly allows_unloading?: boolean
  }
  /**
   * Write form of {@link BlueprintScheduleRecord}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintScheduleRecord.html Online documentation}
   */
  export interface BlueprintScheduleRecordWrite {
    /**
     * Name of the station.
     */
    readonly station?: string
    readonly wait_conditions?: readonly WaitConditionWrite[]
    readonly temporary?: boolean
    readonly created_by_interrupt?: boolean
    readonly allows_unloading?: boolean
  }
  /**
   * @see BlueprintScheduleInterruptWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintScheduleInterrupt.html Online documentation}
   */
  export interface BlueprintScheduleInterrupt {
    /**
     * Defaults to an empty string.
     */
    readonly name?: string
    readonly conditions?: WaitCondition[]
    readonly targets?: BlueprintScheduleRecord[]
    /**
     * Defaults to `false`.
     */
    readonly inside_interrupt?: boolean
  }
  /**
   * Write form of {@link BlueprintScheduleInterrupt}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintScheduleInterrupt.html Online documentation}
   */
  export interface BlueprintScheduleInterruptWrite {
    /**
     * Defaults to an empty string.
     */
    readonly name?: string
    readonly conditions?: readonly WaitConditionWrite[]
    readonly targets?: readonly BlueprintScheduleRecordWrite[]
    /**
     * Defaults to `false`.
     */
    readonly inside_interrupt?: boolean
  }
  /**
   * @see ScheduleInterruptWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScheduleInterrupt.html Online documentation}
   */
  export interface ScheduleInterrupt {
    /**
     * Defaults to an empty string.
     */
    readonly name?: string
    readonly conditions?: WaitCondition[]
    readonly targets?: ScheduleRecord[]
    /**
     * Defaults to `false`.
     */
    readonly inside_interrupt?: boolean
  }
  /**
   * Write form of {@link ScheduleInterrupt}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScheduleInterrupt.html Online documentation}
   */
  export interface ScheduleInterruptWrite {
    /**
     * Defaults to an empty string.
     */
    readonly name?: string
    readonly conditions?: readonly WaitConditionWrite[]
    readonly targets?: readonly ScheduleRecordWrite[]
    /**
     * Defaults to `false`.
     */
    readonly inside_interrupt?: boolean
  }
  /**
   * @see WaitConditionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/WaitCondition.html Online documentation}
   */
  export interface WaitCondition {
    readonly type: WaitConditionType
    /**
     * Specifies how this condition is to be compared with the preceding conditions in the corresponding `wait_conditions` array. Always present when reading, defaults to `"and"` when writing.
     */
    readonly compare_type?: "and" | "or"
    /**
     * Number of ticks to wait when `type` is `"time"`, or number of ticks of inactivity when `type` is `"inactivity"`.
     */
    readonly ticks?: uint32
    /**
     * This is a CircuitCondition and only present when `type` is `"item_count"`, `"circuit"`, `"fluid_count"`, `"fuel_item_count_all"`, or `"fuel_item_count_any"`, and a circuit condition is configured. This is a BlueprintItemIDAndQualityIDPair and only present when `type` is `"request_satisfied"` or `"request_not_satisfied"`
     */
    readonly condition?: CircuitCondition | BlueprintItemIDAndQualityIDPair
    /**
     * Name of the space location. Only present when `type` is "`any_planet_import_zero`" and a planet is configured.
     */
    readonly planet?: string
    /**
     * Name of the station. Only present when `type` is "`specific_destination_full`", "`specific_destination_not_full`", "`at_station`", or "`not_at_station`", and a station is configured.
     */
    readonly station?: string
    /**
     * Amount of damage to take when `type` is `"damage_taken"`.
     */
    readonly damage?: uint32
  }
  /**
   * Write form of {@link WaitCondition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/WaitCondition.html Online documentation}
   */
  export interface WaitConditionWrite {
    readonly type: WaitConditionType
    /**
     * Specifies how this condition is to be compared with the preceding conditions in the corresponding `wait_conditions` array. Always present when reading, defaults to `"and"` when writing.
     */
    readonly compare_type?: "and" | "or"
    /**
     * Number of ticks to wait when `type` is `"time"`, or number of ticks of inactivity when `type` is `"inactivity"`.
     */
    readonly ticks?: uint32
    /**
     * This is a CircuitCondition and only present when `type` is `"item_count"`, `"circuit"`, `"fluid_count"`, `"fuel_item_count_all"`, or `"fuel_item_count_any"`, and a circuit condition is configured. This is a BlueprintItemIDAndQualityIDPair and only present when `type` is `"request_satisfied"` or `"request_not_satisfied"`
     */
    readonly condition?: CircuitConditionWrite | BlueprintItemIDAndQualityIDPair
    /**
     * Name of the space location. Only present when `type` is "`any_planet_import_zero`" and a planet is configured.
     */
    readonly planet?: string
    /**
     * Name of the station. Only present when `type` is "`specific_destination_full`", "`specific_destination_not_full`", "`at_station`", or "`not_at_station`", and a station is configured.
     */
    readonly station?: string
    /**
     * Amount of damage to take when `type` is `"damage_taken"`.
     */
    readonly damage?: uint32
  }
  /**
   * Type of a {@link WaitCondition}.
   *
   * ## Union members
   * - `"time"`
   * - `"full"`
   * - `"empty"`
   * - `"not_empty"`
   * - `"item_count"`
   * - `"circuit"`
   * - `"inactivity"`
   * - `"robots_inactive"`
   * - `"fluid_count"`
   * - `"passenger_present"`
   * - `"passenger_not_present"`
   * - `"fuel_item_count_all"`
   * - `"fuel_item_count_any"`
   * - `"fuel_full"`
   * - `"destination_full_or_no_path"`
   * - `"request_satisfied"`
   * - `"request_not_satisfied"`
   * - `"all_requests_satisfied"`
   * - `"any_request_not_satisfied"`
   * - `"any_request_zero"`
   * - `"any_planet_import_zero"`
   * - `"specific_destination_full"`
   * - `"specific_destination_not_full"`
   * - `"at_station"`
   * - `"not_at_station"`
   * - `"damage_taken"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/WaitConditionType.html Online documentation}
   */
  export type WaitConditionType =
    | "time"
    | "full"
    | "empty"
    | "not_empty"
    | "item_count"
    | "circuit"
    | "inactivity"
    | "robots_inactive"
    | "fluid_count"
    | "passenger_present"
    | "passenger_not_present"
    | "fuel_item_count_all"
    | "fuel_item_count_any"
    | "fuel_full"
    | "destination_full_or_no_path"
    | "request_satisfied"
    | "request_not_satisfied"
    | "all_requests_satisfied"
    | "any_request_not_satisfied"
    | "any_request_zero"
    | "any_planet_import_zero"
    | "specific_destination_full"
    | "specific_destination_not_full"
    | "at_station"
    | "not_at_station"
    | "damage_taken"
  /**
   * @see BlueprintScheduleWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintSchedule.html Online documentation}
   */
  export interface BlueprintSchedule {
    readonly records?: BlueprintScheduleRecord[]
    readonly group?: string
    readonly interrupts?: BlueprintScheduleInterrupt[]
  }
  /**
   * Write form of {@link BlueprintSchedule}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintSchedule.html Online documentation}
   */
  export interface BlueprintScheduleWrite {
    readonly records?: readonly BlueprintScheduleRecordWrite[]
    readonly group?: string
    readonly interrupts?: readonly BlueprintScheduleInterruptWrite[]
  }
  export interface ResearchIngredient {
    /**
     * Prototype name of the required item.
     */
    readonly name: string
    /**
     * Amount of items required to research one unit of technology.
     */
    readonly amount: uint16
  }
  /**
   * Used by {@link TechnologyModifier}.
   *
   * ## Union members
   * - `"inserter-stack-size-bonus"`
   * - `"bulk-inserter-capacity-bonus"`
   * - `"laboratory-speed"`
   * - `"character-logistic-trash-slots"`
   * - `"maximum-following-robots-count"`
   * - `"worker-robot-speed"`
   * - `"worker-robot-storage"`
   * - `"turret-attack"`
   * - `"ammo-damage"`
   * - `"give-item"`
   * - `"gun-speed"`
   * - `"unlock-recipe"`
   * - `"character-crafting-speed"`
   * - `"character-mining-speed"`
   * - `"character-running-speed"`
   * - `"character-build-distance"`
   * - `"character-item-drop-distance"`
   * - `"character-reach-distance"`
   * - `"character-resource-reach-distance"`
   * - `"character-item-pickup-distance"`
   * - `"character-loot-pickup-distance"`
   * - `"character-inventory-slots-bonus"`
   * - `"deconstruction-time-to-live"`
   * - `"max-failed-attempts-per-tick-per-construction-queue"`
   * - `"max-successful-attempts-per-tick-per-construction-queue"`
   * - `"character-health-bonus"`
   * - `"mining-drill-productivity-bonus"`
   * - `"train-braking-force-bonus"`
   * - `"worker-robot-battery"`
   * - `"laboratory-productivity"`
   * - `"follower-robot-lifetime"`
   * - `"artillery-range"`
   * - `"nothing"`
   * - `"character-logistic-requests"`
   * - `"unlock-space-location"`
   * - `"unlock-quality"`
   * - `"unlock-space-platforms"`
   * - `"unlock-circuit-network"`
   * - `"cargo-landing-pad-count"`
   * - `"max-cargo-bay-unloading-distance"`
   * - `"change-recipe-productivity"`
   * - `"cliff-deconstruction-enabled"`
   * - `"mining-with-fluid"`
   * - `"rail-support-on-deep-oil-ocean"`
   * - `"rail-planner-allow-elevated-rails"`
   * - `"beacon-distribution"`
   * - `"create-ghost-on-entity-death"`
   * - `"belt-stack-size-bonus"`
   * - `"vehicle-logistics"`
   * - `"unlock-logistic-network"`
   * - `"unlock-travel-to-space-platforms"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ModifierType.html Online documentation}
   */
  export type ModifierType =
    | "inserter-stack-size-bonus"
    | "bulk-inserter-capacity-bonus"
    | "laboratory-speed"
    | "character-logistic-trash-slots"
    | "maximum-following-robots-count"
    | "worker-robot-speed"
    | "worker-robot-storage"
    | "turret-attack"
    | "ammo-damage"
    | "give-item"
    | "gun-speed"
    | "unlock-recipe"
    | "character-crafting-speed"
    | "character-mining-speed"
    | "character-running-speed"
    | "character-build-distance"
    | "character-item-drop-distance"
    | "character-reach-distance"
    | "character-resource-reach-distance"
    | "character-item-pickup-distance"
    | "character-loot-pickup-distance"
    | "character-inventory-slots-bonus"
    | "deconstruction-time-to-live"
    | "max-failed-attempts-per-tick-per-construction-queue"
    | "max-successful-attempts-per-tick-per-construction-queue"
    | "character-health-bonus"
    | "mining-drill-productivity-bonus"
    | "train-braking-force-bonus"
    | "worker-robot-battery"
    | "laboratory-productivity"
    | "follower-robot-lifetime"
    | "artillery-range"
    | "nothing"
    | "character-logistic-requests"
    | "unlock-space-location"
    | "unlock-quality"
    | "unlock-space-platforms"
    | "unlock-circuit-network"
    | "cargo-landing-pad-count"
    | "max-cargo-bay-unloading-distance"
    | "change-recipe-productivity"
    | "cliff-deconstruction-enabled"
    | "mining-with-fluid"
    | "rail-support-on-deep-oil-ocean"
    | "rail-planner-allow-elevated-rails"
    | "beacon-distribution"
    | "create-ghost-on-entity-death"
    | "belt-stack-size-bonus"
    | "vehicle-logistics"
    | "unlock-logistic-network"
    | "unlock-travel-to-space-platforms"
  /**
   * Common attributes to all variants of {@link TechnologyModifier}.
   */
  export interface BaseTechnologyModifier {
    readonly hidden: boolean
    /**
     * Modifier type. Specifies which of the other fields will be available.
     */
    readonly type: ModifierType
  }
  /**
   * `"ammo-damage"` variant of {@link TechnologyModifier}.
   */
  export interface AmmoDamageTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "ammo-damage"
    /**
     * The prototype name of the ammunition category that is affected.
     */
    readonly ammo_category: string
    /**
     * The amount to increase the current ammo damage by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"artillery-range"` variant of {@link TechnologyModifier}.
   */
  export interface ArtilleryRangeTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "artillery-range"
    /**
     * The amount to increase the current artillery range by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"beacon-distribution"` variant of {@link TechnologyModifier}.
   */
  export interface BeaconDistributionTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "beacon-distribution"
    /**
     * The amount to increase the current beacon distribution by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"belt-stack-size-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface BeltStackSizeBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "belt-stack-size-bonus"
    /**
     * The amount to increase the current belt stack size by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"bulk-inserter-capacity-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface BulkInserterCapacityBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "bulk-inserter-capacity-bonus"
    /**
     * The amount to increase the current bulk inserter capacity by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"cargo-landing-pad-count"` variant of {@link TechnologyModifier}.
   */
  export interface CargoLandingPadCountTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "cargo-landing-pad-count"
    /**
     * The amount to increase the current cargo landing pad count by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"max-cargo-bay-unloading-distance"` variant of {@link TechnologyModifier}.
   */
  export interface MaxCargoBayUnloadingDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "max-cargo-bay-unloading-distance"
    /**
     * The amount to increase the current max cargo bay unloading distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"change-recipe-productivity"` variant of {@link TechnologyModifier}.
   */
  export interface ChangeRecipeProductivityTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "change-recipe-productivity"
    /**
     * The prototype name of the recipe that is affected.
     */
    readonly recipe: string
    /**
     * The amount to increase the current recipe productivity by upon researching.
     */
    readonly change: float
  }
  /**
   * `"character-build-distance"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterBuildDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-build-distance"
    /**
     * The amount to increase the current character build distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-crafting-speed"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterCraftingSpeedTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-crafting-speed"
    /**
     * The amount to increase the current character crafting speed by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-health-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterHealthBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-health-bonus"
    /**
     * The amount to increase the current character health by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-inventory-slots-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterInventorySlotsBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-inventory-slots-bonus"
    /**
     * The amount to increase the current character inventory slots by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-item-drop-distance"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterItemDropDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-item-drop-distance"
    /**
     * The amount to increase the current character item drop distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-item-pickup-distance"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterItemPickupDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-item-pickup-distance"
    /**
     * The amount to increase the current character item pickup distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-loot-pickup-distance"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterLootPickupDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-loot-pickup-distance"
    /**
     * The amount to increase the current character loot pickup distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-logistic-requests"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterLogisticRequestsTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-logistic-requests"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"character-logistic-trash-slots"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterLogisticTrashSlotsTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-logistic-trash-slots"
    /**
     * The amount to increase the current character logistic trash slots by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-mining-speed"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterMiningSpeedTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-mining-speed"
    /**
     * The amount to increase the current character mining speed by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-reach-distance"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterReachDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-reach-distance"
    /**
     * The amount to increase the current character reach distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-resource-reach-distance"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterResourceReachDistanceTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-resource-reach-distance"
    /**
     * The amount to increase the current character resource reach distance by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"character-running-speed"` variant of {@link TechnologyModifier}.
   */
  export interface CharacterRunningSpeedTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "character-running-speed"
    /**
     * The amount to increase the current character running speed by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"cliff-deconstruction-enabled"` variant of {@link TechnologyModifier}.
   */
  export interface CliffDeconstructionEnabledTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "cliff-deconstruction-enabled"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"create-ghost-on-entity-death"` variant of {@link TechnologyModifier}.
   */
  export interface CreateGhostOnEntityDeathTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "create-ghost-on-entity-death"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"deconstruction-time-to-live"` variant of {@link TechnologyModifier}.
   */
  export interface DeconstructionTimeToLiveTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "deconstruction-time-to-live"
    /**
     * The amount of time to live for deconstruction items in ticks.
     */
    readonly modifier: double
  }
  /**
   * `"follower-robot-lifetime"` variant of {@link TechnologyModifier}.
   */
  export interface FollowerRobotLifetimeTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "follower-robot-lifetime"
    /**
     * The amount to increase the current follower robot lifetime by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"give-item"` variant of {@link TechnologyModifier}.
   */
  export interface GiveItemTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "give-item"
    /**
     * The prototype name of the item that is given.
     */
    readonly item: string
    /**
     * The prototype name of quality of the item that is given.
     */
    readonly quality: string
    /**
     * The amount of the item that is given upon researching.
     */
    readonly count: uint32
  }
  /**
   * `"gun-speed"` variant of {@link TechnologyModifier}.
   */
  export interface GunSpeedTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "gun-speed"
    /**
     * The prototype name of the ammunition category that is affected.
     */
    readonly ammo_category: string
    /**
     * The amount to increase the current gun speed by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"inserter-stack-size-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface InserterStackSizeBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "inserter-stack-size-bonus"
    /**
     * The amount to increase the current inserter stack size by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"laboratory-productivity"` variant of {@link TechnologyModifier}.
   */
  export interface LaboratoryProductivityTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "laboratory-productivity"
    /**
     * The amount to increase the current laboratory productivity by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"laboratory-speed"` variant of {@link TechnologyModifier}.
   */
  export interface LaboratorySpeedTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "laboratory-speed"
    /**
     * The amount to increase the current laboratory speed by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"max-failed-attempts-per-tick-per-construction-queue"` variant of {@link TechnologyModifier}.
   */
  export interface MaxFailedAttemptsPerTickPerConstructionQueueTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "max-failed-attempts-per-tick-per-construction-queue"
    /**
     * The maximum number of failed attempts per tick per construction queue.
     */
    readonly modifier: double
  }
  /**
   * `"max-successful-attempts-per-tick-per-construction-queue"` variant of {@link TechnologyModifier}.
   */
  export interface MaxSuccessfulAttemptsPerTickPerConstructionQueueTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "max-successful-attempts-per-tick-per-construction-queue"
    /**
     * The maximum number of successful attempts per tick per construction queue.
     */
    readonly modifier: double
  }
  /**
   * `"maximum-following-robots-count"` variant of {@link TechnologyModifier}.
   */
  export interface MaximumFollowingRobotsCountTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "maximum-following-robots-count"
    /**
     * The amount to increase the current maximum following robots count by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"mining-drill-productivity-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface MiningDrillProductivityBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "mining-drill-productivity-bonus"
    /**
     * The amount to increase the current mining drill productivity by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"mining-with-fluid"` variant of {@link TechnologyModifier}.
   */
  export interface MiningWithFluidTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "mining-with-fluid"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"nothing"` variant of {@link TechnologyModifier}.
   */
  export interface NothingTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "nothing"
    /**
     * The description text for this modifier.
     */
    readonly effect_description: LocalisedString
  }
  /**
   * `"rail-planner-allow-elevated-rails"` variant of {@link TechnologyModifier}.
   */
  export interface RailPlannerAllowElevatedRailsTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "rail-planner-allow-elevated-rails"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"rail-support-on-deep-oil-ocean"` variant of {@link TechnologyModifier}.
   */
  export interface RailSupportOnDeepOilOceanTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "rail-support-on-deep-oil-ocean"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"train-braking-force-bonus"` variant of {@link TechnologyModifier}.
   */
  export interface TrainBrakingForceBonusTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "train-braking-force-bonus"
    /**
     * The amount to increase the current train braking force by upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"turret-attack"` variant of {@link TechnologyModifier}.
   */
  export interface TurretAttackTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "turret-attack"
    /**
     * The prototype name of the turret that is affected.
     */
    readonly turret_id: string
    /**
     * The amount to increase the current turret attack by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"unlock-circuit-network"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockCircuitNetworkTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-circuit-network"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"unlock-quality"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockQualityTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-quality"
    /**
     * The prototype name of the quality that is unlocked upon researching.
     */
    readonly quality: string
  }
  /**
   * `"unlock-recipe"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockRecipeTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-recipe"
    /**
     * The prototype name of the recipe that is unlocked upon researching.
     */
    readonly recipe: string
  }
  /**
   * `"unlock-space-location"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockSpaceLocationTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-space-location"
    /**
     * The prototype name of the space location that is unlocked upon researching.
     */
    readonly space_location: string
  }
  /**
   * `"unlock-space-platforms"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockSpacePlatformsTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-space-platforms"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"unlock-travel-to-space-platforms"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockTravelToSpacePlatformsTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-travel-to-space-platforms"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"vehicle-logistics"` variant of {@link TechnologyModifier}.
   */
  export interface VehicleLogisticsTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "vehicle-logistics"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * `"worker-robot-battery"` variant of {@link TechnologyModifier}.
   */
  export interface WorkerRobotBatteryTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "worker-robot-battery"
    /**
     * The amount to increase the current worker robot battery by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"worker-robot-speed"` variant of {@link TechnologyModifier}.
   */
  export interface WorkerRobotSpeedTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "worker-robot-speed"
    /**
     * The amount to increase the current worker robot speed  by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"worker-robot-storage"` variant of {@link TechnologyModifier}.
   */
  export interface WorkerRobotStorageTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "worker-robot-storage"
    /**
     * The amount to increase the current worker robot storage by upon researching.
     */
    readonly modifier: double
  }
  /**
   * `"unlock-logistic-network"` variant of {@link TechnologyModifier}.
   */
  export interface UnlockLogisticNetworkTechnologyModifier extends BaseTechnologyModifier {
    readonly type: "unlock-logistic-network"
    /**
     * The state this modifier will be in upon researching.
     */
    readonly modifier: boolean
  }
  /**
   * The effect that is applied when a technology is researched.
   *
   * Base attributes: {@link BaseTechnologyModifier}
   *
   * Other attributes may be specified depending on `type`:
   * - `"ammo-damage"`: {@link AmmoDamageTechnologyModifier}
   * - `"artillery-range"`: {@link ArtilleryRangeTechnologyModifier}
   * - `"beacon-distribution"`: {@link BeaconDistributionTechnologyModifier}
   * - `"belt-stack-size-bonus"`: {@link BeltStackSizeBonusTechnologyModifier}
   * - `"bulk-inserter-capacity-bonus"`: {@link BulkInserterCapacityBonusTechnologyModifier}
   * - `"cargo-landing-pad-count"`: {@link CargoLandingPadCountTechnologyModifier}
   * - `"max-cargo-bay-unloading-distance"`: {@link MaxCargoBayUnloadingDistanceTechnologyModifier}
   * - `"change-recipe-productivity"`: {@link ChangeRecipeProductivityTechnologyModifier}
   * - `"character-build-distance"`: {@link CharacterBuildDistanceTechnologyModifier}
   * - `"character-crafting-speed"`: {@link CharacterCraftingSpeedTechnologyModifier}
   * - `"character-health-bonus"`: {@link CharacterHealthBonusTechnologyModifier}
   * - `"character-inventory-slots-bonus"`: {@link CharacterInventorySlotsBonusTechnologyModifier}
   * - `"character-item-drop-distance"`: {@link CharacterItemDropDistanceTechnologyModifier}
   * - `"character-item-pickup-distance"`: {@link CharacterItemPickupDistanceTechnologyModifier}
   * - `"character-loot-pickup-distance"`: {@link CharacterLootPickupDistanceTechnologyModifier}
   * - `"character-logistic-requests"`: {@link CharacterLogisticRequestsTechnologyModifier}
   * - `"character-logistic-trash-slots"`: {@link CharacterLogisticTrashSlotsTechnologyModifier}
   * - `"character-mining-speed"`: {@link CharacterMiningSpeedTechnologyModifier}
   * - `"character-reach-distance"`: {@link CharacterReachDistanceTechnologyModifier}
   * - `"character-resource-reach-distance"`: {@link CharacterResourceReachDistanceTechnologyModifier}
   * - `"character-running-speed"`: {@link CharacterRunningSpeedTechnologyModifier}
   * - `"cliff-deconstruction-enabled"`: {@link CliffDeconstructionEnabledTechnologyModifier}
   * - `"create-ghost-on-entity-death"`: {@link CreateGhostOnEntityDeathTechnologyModifier}
   * - `"deconstruction-time-to-live"`: {@link DeconstructionTimeToLiveTechnologyModifier}
   * - `"follower-robot-lifetime"`: {@link FollowerRobotLifetimeTechnologyModifier}
   * - `"give-item"`: {@link GiveItemTechnologyModifier}
   * - `"gun-speed"`: {@link GunSpeedTechnologyModifier}
   * - `"inserter-stack-size-bonus"`: {@link InserterStackSizeBonusTechnologyModifier}
   * - `"laboratory-productivity"`: {@link LaboratoryProductivityTechnologyModifier}
   * - `"laboratory-speed"`: {@link LaboratorySpeedTechnologyModifier}
   * - `"max-failed-attempts-per-tick-per-construction-queue"`: {@link MaxFailedAttemptsPerTickPerConstructionQueueTechnologyModifier}
   * - `"max-successful-attempts-per-tick-per-construction-queue"`: {@link MaxSuccessfulAttemptsPerTickPerConstructionQueueTechnologyModifier}
   * - `"maximum-following-robots-count"`: {@link MaximumFollowingRobotsCountTechnologyModifier}
   * - `"mining-drill-productivity-bonus"`: {@link MiningDrillProductivityBonusTechnologyModifier}
   * - `"mining-with-fluid"`: {@link MiningWithFluidTechnologyModifier}
   * - `"nothing"`: {@link NothingTechnologyModifier}
   * - `"rail-planner-allow-elevated-rails"`: {@link RailPlannerAllowElevatedRailsTechnologyModifier}
   * - `"rail-support-on-deep-oil-ocean"`: {@link RailSupportOnDeepOilOceanTechnologyModifier}
   * - `"train-braking-force-bonus"`: {@link TrainBrakingForceBonusTechnologyModifier}
   * - `"turret-attack"`: {@link TurretAttackTechnologyModifier}
   * - `"unlock-circuit-network"`: {@link UnlockCircuitNetworkTechnologyModifier}
   * - `"unlock-quality"`: {@link UnlockQualityTechnologyModifier}
   * - `"unlock-recipe"`: {@link UnlockRecipeTechnologyModifier}
   * - `"unlock-space-location"`: {@link UnlockSpaceLocationTechnologyModifier}
   * - `"unlock-space-platforms"`: {@link UnlockSpacePlatformsTechnologyModifier}
   * - `"unlock-travel-to-space-platforms"`: {@link UnlockTravelToSpacePlatformsTechnologyModifier}
   * - `"vehicle-logistics"`: {@link VehicleLogisticsTechnologyModifier}
   * - `"worker-robot-battery"`: {@link WorkerRobotBatteryTechnologyModifier}
   * - `"worker-robot-speed"`: {@link WorkerRobotSpeedTechnologyModifier}
   * - `"worker-robot-storage"`: {@link WorkerRobotStorageTechnologyModifier}
   * - `"unlock-logistic-network"`: {@link UnlockLogisticNetworkTechnologyModifier}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TechnologyModifier.html Online documentation}
   */
  export type TechnologyModifier =
    | AmmoDamageTechnologyModifier
    | ArtilleryRangeTechnologyModifier
    | BeaconDistributionTechnologyModifier
    | BeltStackSizeBonusTechnologyModifier
    | BulkInserterCapacityBonusTechnologyModifier
    | CargoLandingPadCountTechnologyModifier
    | MaxCargoBayUnloadingDistanceTechnologyModifier
    | ChangeRecipeProductivityTechnologyModifier
    | CharacterBuildDistanceTechnologyModifier
    | CharacterCraftingSpeedTechnologyModifier
    | CharacterHealthBonusTechnologyModifier
    | CharacterInventorySlotsBonusTechnologyModifier
    | CharacterItemDropDistanceTechnologyModifier
    | CharacterItemPickupDistanceTechnologyModifier
    | CharacterLootPickupDistanceTechnologyModifier
    | CharacterLogisticRequestsTechnologyModifier
    | CharacterLogisticTrashSlotsTechnologyModifier
    | CharacterMiningSpeedTechnologyModifier
    | CharacterReachDistanceTechnologyModifier
    | CharacterResourceReachDistanceTechnologyModifier
    | CharacterRunningSpeedTechnologyModifier
    | CliffDeconstructionEnabledTechnologyModifier
    | CreateGhostOnEntityDeathTechnologyModifier
    | DeconstructionTimeToLiveTechnologyModifier
    | FollowerRobotLifetimeTechnologyModifier
    | GiveItemTechnologyModifier
    | GunSpeedTechnologyModifier
    | InserterStackSizeBonusTechnologyModifier
    | LaboratoryProductivityTechnologyModifier
    | LaboratorySpeedTechnologyModifier
    | MaxFailedAttemptsPerTickPerConstructionQueueTechnologyModifier
    | MaxSuccessfulAttemptsPerTickPerConstructionQueueTechnologyModifier
    | MaximumFollowingRobotsCountTechnologyModifier
    | MiningDrillProductivityBonusTechnologyModifier
    | MiningWithFluidTechnologyModifier
    | NothingTechnologyModifier
    | RailPlannerAllowElevatedRailsTechnologyModifier
    | RailSupportOnDeepOilOceanTechnologyModifier
    | TrainBrakingForceBonusTechnologyModifier
    | TurretAttackTechnologyModifier
    | UnlockCircuitNetworkTechnologyModifier
    | UnlockQualityTechnologyModifier
    | UnlockRecipeTechnologyModifier
    | UnlockSpaceLocationTechnologyModifier
    | UnlockSpacePlatformsTechnologyModifier
    | UnlockTravelToSpacePlatformsTechnologyModifier
    | VehicleLogisticsTechnologyModifier
    | WorkerRobotBatteryTechnologyModifier
    | WorkerRobotSpeedTechnologyModifier
    | WorkerRobotStorageTechnologyModifier
    | UnlockLogisticNetworkTechnologyModifier
  /**
   * Common attributes to all variants of {@link Ingredient}.
   */
  export interface BaseIngredient {
    readonly type: "item" | "fluid"
    /**
     * Prototype name of the required item or fluid.
     */
    readonly name: string
  }
  /**
   * `"fluid"` variant of {@link Ingredient}.
   */
  export interface FluidIngredient extends BaseIngredient {
    readonly type: "fluid"
    /**
     * Amount of the fluid.
     */
    readonly amount: double
    /**
     * The minimum fluid temperature required.
     */
    readonly minimum_temperature?: float
    /**
     * The maximum fluid temperature allowed.
     */
    readonly maximum_temperature?: float
    /**
     * When minimum and maximum temperature are the same, this property will be present instead of the other two.
     */
    readonly temperature?: float
    /**
     * How much of this ingredient is ignored by statistics.
     */
    readonly ignored_by_stats?: double
    readonly fluidbox_index?: uint32
    readonly fluidbox_multiplier?: uint8
    readonly optional_fluidbox_indexes?: uint32[]
  }
  /**
   * `"item"` variant of {@link Ingredient}.
   */
  export interface ItemIngredient extends BaseIngredient {
    readonly type: "item"
    /**
     * Amount of the item.
     */
    readonly amount: uint16
    /**
     * How much of this ingredient is ignored by statistics.
     */
    readonly ignored_by_stats?: uint16
    readonly quality_min?: LuaQualityPrototype
    readonly quality_max?: LuaQualityPrototype
    readonly quality_change?: int8
    readonly spoil_weight?: float
  }
  /**
   * Base attributes: {@link BaseIngredient}
   *
   * Other attributes may be specified depending on `type`:
   * - `"fluid"`: {@link FluidIngredient}
   * - `"item"`: {@link ItemIngredient}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Ingredient.html Online documentation}
   */
  export type Ingredient = FluidIngredient | ItemIngredient
  /**
   * Candidate chunks are given scores to determine which one of them should be expanded into. This score takes into account various settings noted below. The iteration is over a square region centered around the chunk for which the calculation is done, and includes the central chunk as well. Distances are calculated as {@linkplain https://en.wikipedia.org/wiki/Euclidean_distance Euclidean distance}.
   *
   * The pseudocode algorithm to determine a chunk's score is as follows:
   *
   * ```
   * player = 0
   * for neighbour in all chunks within enemy_building_influence_radius from chunk :
   *   if neighbour has player buildings :
   *     player += neighbouring_chunk_coefficient ^ distance(chunk, neighbour)
   *       * building_coefficient
   * base = 0
   * for neighbour in all chunks within friendly_base_influence_radius from chunk :
   *   if neighbour has enemy bases :
   *     base += neighbouring_base_chunk_coefficient ^ distance(chunk, neighbour)
   *       * other_base_coefficient
   * score(chunk) = 1 / (1 + player + base)
   * ```
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EnemyExpansionMapSettings.html Online documentation}
   */
  export interface EnemyExpansionMapSettings {
    /**
     * Whether enemy expansion is enabled at all.
     */
    readonly enabled: boolean
    /**
     * Distance in chunks from the furthest base around to prevent expansions from reaching too far into the player's territory. Defaults to `5`.
     */
    readonly max_expansion_distance: uint32
    /**
     * Distance in chunks from the furthest base around to prevent expansions from being too close to existing bases. Defaults to `3`.
     */
    readonly min_expansion_distance: uint32
    /**
     * Defaults to `6`.
     */
    readonly friendly_base_influence_radius: uint32
    /**
     * Defaults to `3`.
     */
    readonly enemy_building_influence_radius: uint32
    /**
     * Defaults to `0.5`.
     */
    readonly building_coefficient: double
    /**
     * Defaults to `3.0`.
     */
    readonly other_base_coefficient: double
    /**
     * Defaults to `0.5`.
     */
    readonly neighbouring_chunk_coefficient: double
    /**
     * Defaults to `0.5`.
     */
    readonly neighbouring_base_chunk_coefficient: double
    /**
     * A chunk has to have at most this high of a percentage of unbuildable tiles for it to be considered a candidate to avoid chunks full of water as candidates. Defaults to `0.8`, or 80%.
     */
    readonly max_colliding_tiles_coefficient: double
    /**
     * The minimum size of a biter group that goes to build a new base. This is multiplied by the evolution factor. Defaults to `5`.
     */
    readonly settler_group_min_size: uint32
    /**
     * The maximum size of a biter group that goes to build a new base. This is multiplied by the evolution factor. Defaults to `10`.
     */
    readonly settler_group_max_size: uint32
    /**
     * The minimum time between expansions in ticks. The actual cooldown is adjusted to the current evolution levels. Defaults to `10*3 600=36 000` ticks.
     */
    readonly min_expansion_cooldown: uint32
    /**
     * The maximum time between expansions in ticks. The actual cooldown is adjusted to the current evolution levels. Defaults to `60*3 600=216 000` ticks.
     */
    readonly max_expansion_cooldown: uint32
    /**
     * Cooldown in ticks for dispatching units when building bases. Defaults to `60*30=1 800` ticks.
     */
    readonly build_base_unit_dispatch_cooldown: uint32
  }
  export interface AsteroidMapSettings {
    readonly spawning_rate: double
    readonly max_ray_portals_expanded_per_tick: uint32
  }
  export interface UnitGroupMapSettings {
    /**
     * The minimum amount of time in ticks a group will spend gathering before setting off. The actual time is a random time between the minimum and maximum times. Defaults to `3 600` ticks.
     */
    readonly min_group_gathering_time: uint32
    /**
     * The maximum amount of time in ticks a group will spend gathering before setting off. The actual time is a random time between the minimum and maximum times. Defaults to `10*3 600=36 000` ticks.
     */
    readonly max_group_gathering_time: uint32
    /**
     * After gathering has finished, the group is allowed to wait this long in ticks for delayed members. New members are not accepted anymore however. Defaults to `2*3 600=7 200` ticks.
     */
    readonly max_wait_time_for_late_members: uint32
    /**
     * The minimum group radius in tiles. The actual radius is adjusted based on the number of members. Defaults to `5.0`.
     */
    readonly min_group_radius: double
    /**
     * The maximum group radius in tiles. The actual radius is adjusted based on the number of members. Defaults to `30.0`.
     */
    readonly max_group_radius: double
    /**
     * The maximum speed a percentage of its regular speed that a group member can speed up to when catching up with the group. Defaults to `1.4`, or 140%.
     */
    readonly max_member_speedup_when_behind: double
    /**
     * The minimum speed a percentage of its regular speed that a group member can slow down to when ahead of the group. Defaults to `0.6`, or 60%.
     */
    readonly max_member_slowdown_when_ahead: double
    /**
     * The minimum speed as a percentage of its maximum speed that a group will slow down to so members that fell behind can catch up. Defaults to `0.3`, or 30%.
     */
    readonly max_group_slowdown_factor: double
    /**
     * When a member of a group falls back more than this factor times the group radius, the group will slow down to its `max_group_slowdown_factor` speed to let them catch up. Defaults to `3`.
     */
    readonly max_group_member_fallback_factor: double
    /**
     * When a member of a group falls back more than this factor times the group radius, it will be dropped from the group. Defaults to `10`.
     */
    readonly member_disown_distance: double
    readonly tick_tolerance_when_member_arrives: uint32
    /**
     * The maximum number of automatically created unit groups gathering for attack at any time. Defaults to `30`.
     */
    readonly max_gathering_unit_groups: uint32
    /**
     * The maximum number of members for an attack unit group. This only affects automatically created unit groups, manual groups created through the API are unaffected. Defaults to `200`.
     */
    readonly max_unit_group_size: uint32
  }
  export interface PathFinderMapSettings {
    /**
     * The pathfinder performs a step of the backward search every `fwd2bwd_ratio`'th step. The minimum allowed value is `2`, which means symmetric search. The default value is `5`.
     */
    readonly fwd2bwd_ratio: uint32
    /**
     * When looking at which node to check next, their heuristic value is multiplied by this ratio. The higher it is, the more the search is directed straight at the goal. Defaults to `2`.
     */
    readonly goal_pressure_ratio: double
    /**
     * Whether to cache paths at all. Defaults to `true`.
     */
    readonly use_path_cache: boolean
    /**
     * The maximum number of nodes that are expanded per tick. Defaults to `1 000`.
     */
    readonly max_steps_worked_per_tick: double
    /**
     * The maximum amount of work each pathfinding job is allowed to do per tick. Defaults to `8 000`.
     */
    readonly max_work_done_per_tick: uint32
    /**
     * Number of elements in the short cache. Defaults to `5`.
     */
    readonly short_cache_size: uint32
    /**
     * Number of elements in the long cache. Defaults to `25`.
     */
    readonly long_cache_size: uint32
    /**
     * The minimal distance to the goal in tiles required to be searched in the short path cache. Defaults to `10`.
     */
    readonly short_cache_min_cacheable_distance: double
    /**
     * The minimal number of nodes required to be searched in the short path cache. Defaults to `50`.
     */
    readonly short_cache_min_algo_steps_to_cache: uint32
    /**
     * The minimal distance to the goal in tiles required to be searched in the long path cache. Defaults to `30`.
     */
    readonly long_cache_min_cacheable_distance: double
    /**
     * When looking for a connection to a cached path, search at most for this number of steps times the original estimate. Defaults to `100`.
     */
    readonly cache_max_connect_to_cache_steps_multiplier: uint32
    /**
     * When looking for a path from cache, make sure it doesn't start too far from the requested start in relative terms. Defaults to `0.2`.
     */
    readonly cache_accept_path_start_distance_ratio: double
    /**
     * When looking for a path from cache, make sure it doesn't end too far from the requested end in relative terms. This is typically more lenient than the start ratio since the end target could be moving. Defaults to `0.15`.
     */
    readonly cache_accept_path_end_distance_ratio: double
    /**
     * Same principle as `cache_accept_path_start_distance_ratio`, but used for negative cache queries. Defaults to `0.3`.
     */
    readonly negative_cache_accept_path_start_distance_ratio: double
    /**
     * Same principle as `cache_accept_path_end_distance_ratio`, but used for negative cache queries. Defaults to `0.3`.
     */
    readonly negative_cache_accept_path_end_distance_ratio: double
    /**
     * When assigning a rating to the best path, this multiplier times start distances is considered. Defaults to `10`.
     */
    readonly cache_path_start_distance_rating_multiplier: double
    /**
     * When assigning a rating to the best path, this multiplier times end distances is considered. This value is typically higher than the start multiplier as this results in better end path quality. Defaults to `20`.
     */
    readonly cache_path_end_distance_rating_multiplier: double
    /**
     * A penalty that is applied for another unit that is on the way to the goal. This is mainly relevant for situations where a group of units has arrived at the target they are supposed to attack, making units further back circle around to reach the target. Defaults to `30`.
     */
    readonly stale_enemy_with_same_destination_collision_penalty: double
    /**
     * The distance in tiles after which other moving units are not considered for pathfinding. Defaults to `5`.
     */
    readonly ignore_moving_enemy_collision_distance: double
    /**
     * A penalty that is applied for another unit that is too close and either not moving or has a different goal. Defaults to `30`.
     */
    readonly enemy_with_different_destination_collision_penalty: double
    /**
     * The general collision penalty with other units. Defaults to `10`.
     */
    readonly general_entity_collision_penalty: double
    /**
     * The collision penalty for positions that require the destruction of an entity to get to. Defaults to `3`.
     */
    readonly general_entity_subsequent_collision_penalty: double
    /**
     * The collision penalty for collisions in the extended bounding box but outside the entity's actual bounding box. Defaults to `3`.
     */
    readonly extended_collision_penalty: double
    /**
     * The amount of path finder requests accepted per tick regardless of the requested path's length. Defaults to `10`.
     */
    readonly max_clients_to_accept_any_new_request: uint32
    /**
     * When the `max_clients_to_accept_any_new_request` amount is exhausted, only path finder requests with a short estimate will be accepted until this amount (per tick) is reached. Defaults to `100`.
     */
    readonly max_clients_to_accept_short_new_request: uint32
    /**
     * The maximum direct distance in tiles before a request is no longer considered short. Defaults to `100`.
     */
    readonly direct_distance_to_consider_short_request: uint32
    /**
     * The maximum amount of nodes a short request will traverse before being rescheduled as a long request. Defaults to `1000`.
     */
    readonly short_request_max_steps: uint32
    /**
     * The amount of steps that are allocated to short requests each tick, as a percentage of all available steps. Defaults to `0.5`, or 50%.
     */
    readonly short_request_ratio: double
    /**
     * The minimum amount of steps that are guaranteed to be performed for every request. Defaults to `2000`.
     */
    readonly min_steps_to_check_path_find_termination: uint32
    /**
     * If the actual amount of steps is higher than the initial estimate by this factor, pathfinding is terminated. Defaults to `2000.0`.
     */
    readonly start_to_goal_cost_multiplier_to_terminate_path_find: double
    /**
     * The thresholds of waiting clients after each of which the per-tick work limit will be increased by the corresponding value in `overload_multipliers`. This is to avoid clients having to wait too long. Must have the same number of elements as `overload_multipliers`. Defaults to `{0, 100, 500}`.
     */
    readonly overload_levels: uint32[]
    /**
     * The multipliers to the amount of per-tick work applied after the corresponding thresholds in `overload_levels` have been reached. Must have the same number of elements as `overload_multipliers`. Defaults to `{2, 3, 4}`.
     */
    readonly overload_multipliers: double[]
    /**
     * The delay in ticks between decrementing the score of all paths in the negative cache by one. Defaults to `20`.
     */
    readonly negative_path_cache_delay_interval: uint32
  }
  export interface MapDifficultySettings {
    /**
     * A value in range [0.001, 100000].
     */
    readonly technology_price_multiplier: double
    /**
     * A value in range [0.01, 100].
     */
    readonly spoil_time_modifier: double
  }
  /**
   * Technology difficulty settings. Updating any of the attributes will immediately take effect in the game engine.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DifficultySettings.html Online documentation}
   */
  export interface DifficultySettings {
    /**
     * A value in range [0.001, 100000].
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DifficultySettings.technology_price_multiplier.html Online documentation}
     */
    technology_price_multiplier: double
    /**
     * A value in range [0.01, 100].
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DifficultySettings.spoil_time_modifier.html Online documentation}
     */
    spoil_time_modifier: double
  }
  /**
   * A standard table containing all {@link MapSettings} attributes plus an additional table that contains all {@link DifficultySettings} properties.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapAndDifficultySettings.html Online documentation}
   */
  export interface MapAndDifficultySettings {
    readonly pollution: PollutionMapSettings
    readonly enemy_evolution: EnemyEvolutionMapSettings
    readonly enemy_expansion: EnemyExpansionMapSettings
    readonly unit_group: UnitGroupMapSettings
    readonly path_finder: PathFinderMapSettings
    readonly asteroids: AsteroidMapSettings
    /**
     * If a behavior fails this many times, the enemy (or enemy group) is destroyed. This solves biters getting stuck within their own base.
     */
    readonly max_failed_behavior_count: uint32
    readonly difficulty_settings: MapDifficultySettings
  }
  /**
   * Various game-related settings. Updating any of the attributes will immediately take effect in the game engine.
   * @example
   * -- Increase the number of short paths the pathfinder can cache.
   * game.map_settings.path_finder.short_cache_size = 15
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapSettings.html Online documentation}
   */
  export interface MapSettings {
    pollution: PollutionMapSettings
    enemy_evolution: EnemyEvolutionMapSettings
    enemy_expansion: EnemyExpansionMapSettings
    unit_group: UnitGroupMapSettings
    path_finder: PathFinderMapSettings
    asteroids: AsteroidMapSettings
    /**
     * If a behavior fails this many times, the enemy (or enemy group) is destroyed. This solves biters getting stuck within their own base.
     * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapSettings.max_failed_behavior_count.html Online documentation}
     */
    max_failed_behavior_count: uint32
  }
  /**
   * A floating point number specifying an amount.
   *
   * For backwards compatibility, MapGenSizes can also be specified as a string, which will be converted to a number (when queried, a number will always be returned).
   *
   * The map generation algorithm officially supports the range of values the in-game map generation screen shows (specifically `0` and values from `1/6` to `6`). Values outside this range are not guaranteed to work as expected.
   *
   * ## Union members
   * - {@link float}: Specifying a map gen dimension.
   * - `"none"`: equivalent to `0`.
   * - `"very-low"`: equivalent to `1/2`.
   * - `"very-small"`: equivalent to `1/2`.
   * - `"very-poor"`: equivalent to `1/2`.
   * - `"low"`: equivalent to `1/sqrt(2)`.
   * - `"small"`: equivalent to `1/sqrt(2)`.
   * - `"poor"`: equivalent to `1/sqrt(2)`.
   * - `"normal"`: equivalent to `1`.
   * - `"medium"`: equivalent to `1`.
   * - `"regular"`: equivalent to `1`.
   * - `"high"`: equivalent to `sqrt(2)`.
   * - `"big"`: equivalent to `sqrt(2)`.
   * - `"good"`: equivalent to `sqrt(2)`.
   * - `"very-high"`: equivalent to `2`.
   * - `"very-big"`: equivalent to `2`.
   * - `"very-good"`: equivalent to `2`.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapGenSize.html Online documentation}
   */
  export type MapGenSize =
    | float
    | "none"
    | "very-low"
    | "very-small"
    | "very-poor"
    | "low"
    | "small"
    | "poor"
    | "normal"
    | "medium"
    | "regular"
    | "high"
    | "big"
    | "good"
    | "very-high"
    | "very-big"
    | "very-good"
  /**
   * These values are for the time frame of one second (60 ticks).
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PollutionMapSettings.html Online documentation}
   */
  export interface PollutionMapSettings {
    /**
     * Whether pollution is enabled at all.
     */
    readonly enabled: boolean
    /**
     * The amount that is diffused to a neighboring chunk (possibly repeated for other directions as well). Defaults to `0.02`.
     */
    readonly diffusion_ratio: double
    /**
     * The amount of PUs that need to be in a chunk for it to start diffusing. Defaults to `15`.
     */
    readonly min_to_diffuse: double
    /**
     * The amount of pollution eaten by a chunk's tiles as a percentage of 1. Also known as absorption modifier. Defaults to `1`.
     */
    readonly ageing: double
    /**
     * Any amount of pollution larger than this value is visualized as this value instead. Defaults to `150`.
     */
    readonly expected_max_per_chunk: double
    /**
     * Any amount of pollution smaller than this value (but bigger than zero) is visualized as this value instead. Defaults to `50`.
     */
    readonly min_to_show_per_chunk: double
    /**
     * Defaults to `60`.
     */
    readonly min_pollution_to_damage_trees: double
    /**
     * Defaults to `150`.
     */
    readonly pollution_with_max_forest_damage: double
    /**
     * Defaults to `50`.
     */
    readonly pollution_per_tree_damage: double
    /**
     * Defaults to `10`.
     */
    readonly pollution_restored_per_tree_damage: double
    /**
     * Defaults to `1`.
     */
    readonly enemy_attack_pollution_consumption_modifier: double
  }
  /**
   * These values represent a percentual increase in evolution. This means a value of `0.1` would increase evolution by 10%.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EnemyEvolutionMapSettings.html Online documentation}
   */
  export interface EnemyEvolutionMapSettings {
    /**
     * Whether enemy evolution is enabled at all.
     */
    readonly enabled: boolean
    /**
     * The amount evolution naturally progresses by every second. Defaults to `0.000004`.
     */
    readonly time_factor: double
    /**
     * The amount evolution progresses for every destroyed spawner. Defaults to `0.002`.
     */
    readonly destroy_factor: double
    /**
     * The amount evolution progresses for every unit of pollution. Defaults to `0.0000009`.
     */
    readonly pollution_factor: double
  }
  /**
   * @see AutoplaceControlWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AutoplaceControl.html Online documentation}
   */
  export interface AutoplaceControl {
    /**
     * For things that are placed as spots such as ores and enemy bases, frequency is generally proportional to number of spots placed per unit area. For continuous features such as forests, frequency is how compressed the probability function is over distance, i.e. the inverse of 'scale'. When the {@link LuaAutoplaceControlPrototype} is of the category `"terrain"`, then scale is shown in the map generator GUI instead of frequency.
     */
    readonly frequency: float
    /**
     * For things that are placed as spots, size is proportional to the area of each spot. For continuous features, size affects how much of the map is covered with the thing, and is called 'coverage' in the GUI.
     */
    readonly size: float
    /**
     * Has different effects for different things, but generally affects the 'health' or density of a thing that is placed without affecting where it is placed. For trees, richness affects tree health.  For ores, richness multiplies the amount of ore at any given tile in a patch. Metadata about autoplace controls (such as whether or not 'richness' does anything for them) can be found in the {@link LuaAutoplaceControlPrototype} by looking up `prototypes.autoplace_control[(control prototype name)]`, e.g. `prototypes.autoplace_control["enemy-base"].richness` is false, because enemy base autoplacement doesn't use richness.
     */
    readonly richness: float
  }
  /**
   * Write form of {@link AutoplaceControl}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AutoplaceControl.html Online documentation}
   */
  export interface AutoplaceControlWrite {
    /**
     * For things that are placed as spots such as ores and enemy bases, frequency is generally proportional to number of spots placed per unit area. For continuous features such as forests, frequency is how compressed the probability function is over distance, i.e. the inverse of 'scale'. When the {@link LuaAutoplaceControlPrototype} is of the category `"terrain"`, then scale is shown in the map generator GUI instead of frequency.
     */
    readonly frequency: MapGenSize
    /**
     * For things that are placed as spots, size is proportional to the area of each spot. For continuous features, size affects how much of the map is covered with the thing, and is called 'coverage' in the GUI.
     */
    readonly size: MapGenSize
    /**
     * Has different effects for different things, but generally affects the 'health' or density of a thing that is placed without affecting where it is placed. For trees, richness affects tree health.  For ores, richness multiplies the amount of ore at any given tile in a patch. Metadata about autoplace controls (such as whether or not 'richness' does anything for them) can be found in the {@link LuaAutoplaceControlPrototype} by looking up `prototypes.autoplace_control[(control prototype name)]`, e.g. `prototypes.autoplace_control["enemy-base"].richness` is false, because enemy base autoplacement doesn't use richness.
     */
    readonly richness: MapGenSize
  }
  /**
   * @see CliffPlacementSettingsWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CliffPlacementSettings.html Online documentation}
   */
  export interface CliffPlacementSettings {
    /**
     * Name of the cliff prototype.
     */
    readonly name: string
    /**
     * Name of the autoplace control prototype.
     */
    readonly control: string
    /**
     * Elevation at which the first row of cliffs is placed. The default is `10`, and this cannot be set from the map generation GUI.
     */
    readonly cliff_elevation_0: float
    /**
     * Elevation difference between successive rows of cliffs. This is inversely proportional to 'frequency' in the map generation GUI. Specifically, when set from the GUI the value is `40 / frequency`.
     */
    readonly cliff_elevation_interval: float
    /**
     * Smoothing makes cliffs straighter on rough elevation but makes placement inaccurate. 0 is no smoothing, 1 is full smoothing. Values outside of 0-1 are possible for specific effects but not recommended.
     */
    readonly cliff_smoothing: float
    /**
     * Corresponds to 'continuity' in the GUI. This value is not used directly, but is used by the 'cliffiness' noise expression, which in combination with elevation and the two cliff elevation properties drives cliff placement (cliffs are placed when elevation crosses the elevation contours defined by `cliff_elevation_0` and `cliff_elevation_interval` when 'cliffiness' is greater than `0.5`). The default 'cliffiness' expression interprets this value such that larger values result in longer unbroken walls of cliffs, and smaller values (between `0` and `1`) result in larger gaps in cliff walls.
     */
    readonly richness: float
  }
  /**
   * Write form of {@link CliffPlacementSettings}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CliffPlacementSettings.html Online documentation}
   */
  export interface CliffPlacementSettingsWrite {
    /**
     * Name of the cliff prototype.
     */
    readonly name: string
    /**
     * Name of the autoplace control prototype.
     */
    readonly control: string
    /**
     * Elevation at which the first row of cliffs is placed. The default is `10`, and this cannot be set from the map generation GUI.
     */
    readonly cliff_elevation_0: float
    /**
     * Elevation difference between successive rows of cliffs. This is inversely proportional to 'frequency' in the map generation GUI. Specifically, when set from the GUI the value is `40 / frequency`.
     */
    readonly cliff_elevation_interval: float
    /**
     * Smoothing makes cliffs straighter on rough elevation but makes placement inaccurate. 0 is no smoothing, 1 is full smoothing. Values outside of 0-1 are possible for specific effects but not recommended.
     */
    readonly cliff_smoothing: float
    /**
     * Corresponds to 'continuity' in the GUI. This value is not used directly, but is used by the 'cliffiness' noise expression, which in combination with elevation and the two cliff elevation properties drives cliff placement (cliffs are placed when elevation crosses the elevation contours defined by `cliff_elevation_0` and `cliff_elevation_interval` when 'cliffiness' is greater than `0.5`). The default 'cliffiness' expression interprets this value such that larger values result in longer unbroken walls of cliffs, and smaller values (between `0` and `1`) result in larger gaps in cliff walls.
     */
    readonly richness: MapGenSize
  }
  /**
   * @see AutoplaceSettingsWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AutoplaceSettings.html Online documentation}
   */
  export interface AutoplaceSettings {
    /**
     * Whether missing autoplace names for this type should be default enabled. Always defined when reading autoplace settings.
     */
    readonly treat_missing_as_default?: boolean
    /**
     * Always defined when reading autoplace settings.
     */
    readonly settings?: Record<string, AutoplaceControl>
  }
  /**
   * Write form of {@link AutoplaceSettings}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AutoplaceSettings.html Online documentation}
   */
  export interface AutoplaceSettingsWrite {
    /**
     * Whether missing autoplace names for this type should be default enabled. Always defined when reading autoplace settings.
     */
    readonly treat_missing_as_default?: boolean
    /**
     * Always defined when reading autoplace settings.
     */
    readonly settings?: Record<string, AutoplaceControlWrite>
  }
  export interface TerritorySettings {
    readonly units: string[]
    readonly territory_index_expression: string
    readonly territory_variation_expression: string
    readonly minimum_territory_size: uint32
  }
  /**
   * When reading MapGenSettings, all properties will always be present, but they can be omitted when writing.
   * @see MapGenSettingsWrite
   * @example
   * -- Assuming a NamedNoiseExpression with the name "my-alternate-grass1-probability" is defined...
   * local surface = game.player.surface
   * local mgs = surface.map_gen_settings
   * mgs.property_expression_names["tile:grass1:probability"] = "my-alternate-grass1-probability"
   * surface.map_gen_settings = mgs
   * -- ...would override the probability of grass1 being placed at any given point on the current surface.
   * @example
   * -- To make there be no deep water on (newly generated chunks) a surface
   * local surface = game.player.surface
   * local mgs = surface.map_gen_settings
   * mgs.property_expression_names["tile:deepwater:probability"] = -1000
   * surface.map_gen_settings = mgs
   * -- This does not require a NamedNoiseExpression to be defined, since literal numbers (and strings naming literal
   * -- numbers, e.g. `"123"`) are understood to stand for constant value expressions.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapGenSettings.html Online documentation}
   */
  export interface MapGenSettings {
    /**
     * Indexed by autoplace control prototype name.
     */
    readonly autoplace_controls?: Record<string, AutoplaceControl>
    /**
     * Whether undefined `autoplace_controls` should fall back to the default controls or not. Defaults to `true`.
     */
    readonly default_enable_all_autoplace_controls?: boolean
    /**
     * Each setting in this dictionary maps the string type to the settings for that type.
     */
    readonly autoplace_settings?: Record<"entity" | "tile" | "decorative", AutoplaceSettings>
    /**
     * ) The random seed used to generated this map.
     */
    readonly seed?: uint32
    /**
     * ) Width in tiles. If `0`, the map has 'infinite' width, with the actual limitation being one million tiles in each direction from the center.
     */
    readonly width?: uint32
    /**
     * Height in tiles. If `0`, the map has 'infinite' height, with the actual limitation being one million tiles in each direction from the center.
     */
    readonly height?: uint32
    /**
     * Size of the starting area. Defaults to `1`.
     */
    readonly starting_area?: float
    /**
     * Positions of the starting areas.
     */
    readonly starting_points?: MapPosition[]
    /**
     * Whether enemy creatures will not attack unless the player first attacks them.
     */
    readonly peaceful_mode?: boolean
    /**
     * Whether enemy creatures will not naturally spawn from spawners, map gen, or trigger effects.
     */
    readonly no_enemies_mode?: boolean
    /**
     * Overrides for tile property value generators.
     */
    readonly property_expression_names?: PropertyExpressionNames
    /**
     * Inline noise expression overrides for tile property value generators. Unlike `property_expression_names`, values are parsed as full noise expressions. Takes precedence over `property_expression_names`.
     */
    readonly property_expressions?: Record<string, string>
    /**
     * Map generation settings for entities of the type "cliff".
     */
    readonly cliff_settings?: CliffPlacementSettings
    readonly territory_settings?: TerritorySettings
  }
  /**
   * Write form of {@link MapGenSettings}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapGenSettings.html Online documentation}
   */
  export interface MapGenSettingsWrite {
    /**
     * Indexed by autoplace control prototype name.
     */
    readonly autoplace_controls?: Record<string, AutoplaceControlWrite>
    /**
     * Whether undefined `autoplace_controls` should fall back to the default controls or not. Defaults to `true`.
     */
    readonly default_enable_all_autoplace_controls?: boolean
    /**
     * Each setting in this dictionary maps the string type to the settings for that type.
     */
    readonly autoplace_settings?: Record<"entity" | "tile" | "decorative", AutoplaceSettingsWrite>
    /**
     * ) The random seed used to generated this map.
     */
    readonly seed?: uint32
    /**
     * ) Width in tiles. If `0`, the map has 'infinite' width, with the actual limitation being one million tiles in each direction from the center.
     */
    readonly width?: uint32
    /**
     * Height in tiles. If `0`, the map has 'infinite' height, with the actual limitation being one million tiles in each direction from the center.
     */
    readonly height?: uint32
    /**
     * Size of the starting area. Defaults to `1`.
     */
    readonly starting_area?: MapGenSize
    /**
     * Positions of the starting areas.
     */
    readonly starting_points?: readonly (MapPosition | MapPositionArray)[]
    /**
     * Whether enemy creatures will not attack unless the player first attacks them.
     */
    readonly peaceful_mode?: boolean
    /**
     * Whether enemy creatures will not naturally spawn from spawners, map gen, or trigger effects.
     */
    readonly no_enemies_mode?: boolean
    /**
     * Overrides for tile property value generators.
     */
    readonly property_expression_names?: PropertyExpressionNames
    /**
     * Inline noise expression overrides for tile property value generators. Unlike `property_expression_names`, values are parsed as full noise expressions. Takes precedence over `property_expression_names`.
     */
    readonly property_expressions?: Record<string, string>
    /**
     * Map generation settings for entities of the type "cliff".
     */
    readonly cliff_settings?: CliffPlacementSettingsWrite
    readonly territory_settings?: TerritorySettings
  }
  export interface MapGenPreset {
    /**
     * The string used to alphabetically sort the presets. It is a simple string that has no additional semantic meaning.
     */
    readonly order: string
    /**
     * Whether this is the preset that is selected by default.
     */
    readonly default?: boolean
    readonly basic_settings?: MapGenSettings
    readonly advanced_settings?: AdvancedMapGenSettings
  }
  export interface AdvancedMapGenSettings {
    readonly asteroids: AsteroidMapSettings
    readonly pollution: PollutionMapSettings
    readonly enemy_evolution: EnemyEvolutionMapSettings
    readonly enemy_expansion: EnemyExpansionMapSettings
    readonly difficulty_settings: DifficultySettings
  }
  export interface AutoplaceSpecificationRestriction {
    /**
     * Tile prototype name.
     */
    readonly first?: string
    /**
     * Second prototype name.
     */
    readonly second?: string
  }
  /**
   * The string representation of a noise expression. More detailed information is found on the {@link import("factorio:prototype").NamedNoiseExpression prototype docs}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/NoiseExpressionSourceString.html Online documentation}
   */
  export type NoiseExpressionSourceString = string
  /**
   * Specifies how probability and richness are calculated when placing something on the map.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AutoplaceSpecification.html Online documentation}
   */
  export interface AutoplaceSpecification {
    readonly placement_density: uint32
    /**
     * Control prototype name.
     */
    readonly control?: string
    readonly probability_expression: NoiseExpressionSourceString
    readonly richness_expression?: NoiseExpressionSourceString
    readonly order: string
    readonly default_enabled: boolean
    readonly tile_restriction?: AutoplaceSpecificationRestriction[]
    readonly force: string
  }
  export interface RailExtensionData {
    /**
     * Name of the entity prototype to be built
     */
    readonly name: string
    /**
     * Position of the entity to be built
     */
    readonly position: MapPosition
    /**
     * Direction of the entity to be built
     */
    readonly direction: defines.direction
    /**
     * Goal where this rail extension will go to
     */
    readonly goal: RailLocation
  }
  export interface CraftingQueueItem {
    /**
     * The index of the item in the crafting queue.
     */
    readonly index: uint32
    /**
     * The recipe being crafted.
     */
    readonly recipe: string
    /**
     * The amount of items being crafted.
     */
    readonly count: uint32
    /**
     * The item is a prerequisite for another item in the queue.
     */
    readonly prerequisite: boolean
  }
  export interface ModChangeData {
    /**
     * Old version of the mod. `nil` if the mod wasn't previously present (i.e. it was just added).
     */
    readonly old_version: VersionString | nil
    /**
     * New version of the mod. `nil` if the mod is no longer present (i.e. it was just removed).
     */
    readonly new_version: VersionString | nil
  }
  export interface ConfigurationChangedData {
    /**
     * Old version of the map. Present only when loading map version other than the current version.
     */
    readonly old_version?: VersionString
    /**
     * New version of the map. Present only when loading map version other than the current version.
     */
    readonly new_version?: VersionString
    /**
     * Dictionary of mod changes. It is indexed by mod name.
     */
    readonly mod_changes: Record<string, ModChangeData>
    /**
     * `true` when mod startup settings have changed since the last time this save was loaded.
     */
    readonly mod_startup_settings_changed: boolean
    /**
     * `true` when mod prototype migrations have been applied since the last time this save was loaded.
     */
    readonly migration_applied: boolean
    /**
     * Dictionary of prototype changes due to {@linkplain https://lua-api.factorio.com/2.1.28/auxiliary/migrations.html migrations}. The inner dictionary maps the old prototype name to the new prototype name. The new name will be an empty string if the prototype was removed. Entries are omitted if the old and new prototype name are the same.
     */
    readonly migrations: Record<IDType, Record<string, string>>
  }
  /**
   * @see AsteroidChunkWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AsteroidChunk.html Online documentation}
   */
  export interface AsteroidChunk {
    /**
     * The name of the asteroid chunk prototype.
     */
    readonly name: string
    readonly position: MapPosition
    readonly movement: Vector
  }
  /**
   * Write form of {@link AsteroidChunk}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AsteroidChunk.html Online documentation}
   */
  export interface AsteroidChunkWrite {
    /**
     * The name of the asteroid chunk prototype.
     */
    readonly name: string
    readonly position: MapPosition | MapPositionArray
    readonly movement: Vector | VectorTable
  }
  /**
   * An item thrown overboard on a space platform.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EjectedItem.html Online documentation}
   */
  export interface EjectedItem {
    readonly item: ItemIDAndQualityIDPair
    readonly position: MapPosition
    readonly movement: Vector
    readonly platform_speed_at_creation: double
    readonly creation_tick: MapTick
    readonly expiration_tick: MapTick
  }
  /**
   * The data that can be extracted from a map exchange string, as a plain table.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MapExchangeStringData.html Online documentation}
   */
  export interface MapExchangeStringData {
    readonly map_settings: MapAndDifficultySettings
    readonly map_gen_settings: MapGenSettings
  }
  export interface DetailedItemOnLine {
    readonly stack: LuaItemStack
    /**
     * Linear position of this stack on this line.
     */
    readonly position: float
    /**
     * Unique identifier of this item while it is on transport lines.
     */
    readonly unique_id: uint32
  }
  export interface ItemLocationData {
    readonly surface: LuaSurface
    readonly entity?: LuaEntity
    readonly player?: LuaPlayer
    readonly position: MapPosition
    readonly force: LuaForce
  }
  /**
   * A {@link ChunkPosition} with an added bounding box for the area of the chunk.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ChunkPositionAndArea.html Online documentation}
   */
  export interface ChunkPositionAndArea {
    readonly x: int32
    readonly y: int32
    readonly area: BoundingBox
  }
  export interface CustomCommandData {
    /**
     * The name of the command.
     */
    readonly name: string
    /**
     * The tick the command was used in.
     */
    readonly tick: MapTick
    /**
     * The player who issued the command, or `nil` if it was issued from the server console.
     */
    readonly player_index?: PlayerIndex
    /**
     * The parameter passed after the command, if there is one.
     */
    readonly parameter?: string
  }
  /**
   * ## Union members
   * - `"signal-id"`
   * - `"signal-id-base"`
   * - `"signal-or-number"`
   * - `"simple-slot"`
   * - `"simple-item-slot"`
   * - `"simple-item-with-quality-slot"`
   * - `"recipe-slot"`
   * - `"quickbar-slot"`
   * - `"logistics-button"`
   * - `"logistics-button-space"`
   * - `"text-button-localised-substring"`
   * - `"text-button"`
   * - `"text-button-substring"`
   * - `"inventory-limit-slot-button"`
   * - `"train-schedule-action-button"`
   * - `"choose-button"`
   * - `"textfield"`
   * - `"item-group-tab"`
   * - `"drop-down"`
   * - `"check-box"`
   * - `"switch"`
   * - `"label"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SimulationWidgetType.html Online documentation}
   */
  export type SimulationWidgetType =
    | "signal-id"
    | "signal-id-base"
    | "signal-or-number"
    | "simple-slot"
    | "simple-item-slot"
    | "simple-item-with-quality-slot"
    | "recipe-slot"
    | "quickbar-slot"
    | "logistics-button"
    | "logistics-button-space"
    | "text-button-localised-substring"
    | "text-button"
    | "text-button-substring"
    | "inventory-limit-slot-button"
    | "train-schedule-action-button"
    | "choose-button"
    | "textfield"
    | "item-group-tab"
    | "drop-down"
    | "check-box"
    | "switch"
    | "label"
  export interface BaseSegmentedUnitAIState {
    /**
     * Type of the AI state.
     */
    readonly type: defines.segmented_unit_ai_state
  }
  /**
   * {@link defines.segmented_unit_ai_state.patrolling} variant of {@link SegmentedUnitAIState}.
   */
  export interface PatrollingSegmentedUnitAIState extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.patrolling
    /**
     * Index into the unit's territory's {@link LuaTerritory#get_patrol_path LuaTerritory::get_patrol_path} array. If the unit is not assigned to a territory, then this value is an index into a patrol path that the engine internally uses to guide the segmented unit and cannot be directly accessed. See {@link import("factorio:prototype").SegmentedUnitPrototype#territory_radius SegmentedUnitPrototype::territory_radius}.
     */
    readonly waypoint: uint32
    /**
     * Read-only. The position of the `waypoint` the unit is navigating to. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    readonly destination: MapPosition
  }
  export interface PatrollingSegmentedUnitAIStateWrite extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.patrolling
    /**
     * Index into the unit's territory's {@link LuaTerritory#get_patrol_path LuaTerritory::get_patrol_path} array. If the unit is not assigned to a territory, then this value is an index into a patrol path that the engine internally uses to guide the segmented unit and cannot be directly accessed. See {@link import("factorio:prototype").SegmentedUnitPrototype#territory_radius SegmentedUnitPrototype::territory_radius}.
     */
    readonly waypoint: uint32
    /**
     * Read-only. The position of the `waypoint` the unit is navigating to. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    readonly destination: MapPosition | MapPositionArray
  }
  /**
   * {@link defines.segmented_unit_ai_state.investigating} variant of {@link SegmentedUnitAIState}.
   */
  export interface InvestigatingSegmentedUnitAIState extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.investigating
    /**
     * The position where the unit detected a disturbance in its territory and is presently navigating towards.
     */
    readonly destination: MapPosition
  }
  export interface InvestigatingSegmentedUnitAIStateWrite extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.investigating
    /**
     * The position where the unit detected a disturbance in its territory and is presently navigating towards.
     */
    readonly destination: MapPosition | MapPositionArray
  }
  /**
   * {@link defines.segmented_unit_ai_state.attacking} variant of {@link SegmentedUnitAIState}.
   */
  export interface AttackingSegmentedUnitAIState extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.attacking
    /**
     * The entity that the unit is attacking. May be nil if the entity has been destroyed or is otherwise invalid, but the segmented unit has not had an opportunity to update its AI.
     */
    readonly target?: LuaEntity
    /**
     * Read-only. The position of `target`. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    readonly destination?: MapPosition
  }
  export interface AttackingSegmentedUnitAIStateWrite extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.attacking
    /**
     * The entity that the unit is attacking. May be nil if the entity has been destroyed or is otherwise invalid, but the segmented unit has not had an opportunity to update its AI.
     */
    readonly target?: LuaEntity
    /**
     * Read-only. The position of `target`. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    readonly destination?: MapPosition | MapPositionArray
  }
  /**
   * {@link defines.segmented_unit_ai_state.enraged_at_target} variant of {@link SegmentedUnitAIState}.
   */
  export interface EnragedAtTargetSegmentedUnitAIState extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.enraged_at_target
    /**
     * The map tick when the segmented unit was last attacked. Controls how long the segmented unit will remain enraged before returning to one of the other states. See {@link import("factorio:prototype").SegmentedUnitPrototype#enraged_duration SegmentedUnitPrototype::enraged_duration}.
     */
    readonly last_damage_time: MapTick
    /**
     * Read-only. The number of ticks the segmented unit will remain enraged before transitioning to one of the non-enraged states. This field is provided as a convenience when reading the AI state but is not used during parsing.
     */
    readonly remaining_time: MapTick
    /**
     * The entity that the unit is attacking. May be nil if the entity has been destroyed or is otherwise invalid, but the segmented unit has not had an opportunity to update its AI.
     */
    readonly target?: LuaEntity
    /**
     * True if the `target` entity attacked this segmented unit. Entities that have attacked this segmented unit will have attack priority over those that have not.
     */
    readonly attacked_me: boolean
    /**
     * Read-only. The position of `target`. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    readonly destination?: MapPosition
  }
  export interface EnragedAtTargetSegmentedUnitAIStateWrite extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.enraged_at_target
    /**
     * The map tick when the segmented unit was last attacked. Controls how long the segmented unit will remain enraged before returning to one of the other states. See {@link import("factorio:prototype").SegmentedUnitPrototype#enraged_duration SegmentedUnitPrototype::enraged_duration}.
     */
    readonly last_damage_time: MapTick
    /**
     * Read-only. The number of ticks the segmented unit will remain enraged before transitioning to one of the non-enraged states. This field is provided as a convenience when reading the AI state but is not used during parsing.
     */
    readonly remaining_time: MapTick
    /**
     * The entity that the unit is attacking. May be nil if the entity has been destroyed or is otherwise invalid, but the segmented unit has not had an opportunity to update its AI.
     */
    readonly target?: LuaEntity
    /**
     * True if the `target` entity attacked this segmented unit. Entities that have attacked this segmented unit will have attack priority over those that have not.
     */
    readonly attacked_me: boolean
    /**
     * Read-only. The position of `target`. This field is provided as a convenience when reading the AI state and is not used during parsing.
     */
    readonly destination?: MapPosition | MapPositionArray
  }
  /**
   * {@link defines.segmented_unit_ai_state.enraged_at_nothing} variant of {@link SegmentedUnitAIState}.
   */
  export interface EnragedAtNothingSegmentedUnitAIState extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.enraged_at_nothing
    /**
     * The map tick when the segmented unit was last attacked. Controls how long the segmented unit will remain enraged before returning to one of the non-enraged states. See {@link import("factorio:prototype").SegmentedUnitPrototype#enraged_duration SegmentedUnitPrototype::enraged_duration}.
     */
    readonly last_damage_time: MapTick
    /**
     * Read-only. The number of ticks the segmented unit will remain enraged before transitioning to one of the non-enraged states. This field is provided as a convenience when reading the AI state but is not used during parsing.
     */
    readonly remaining_time: MapTick
    /**
     * The arbitrary position the segmented unit is navigating to while searching for a nearby attack target.
     */
    readonly destination: MapPosition
  }
  export interface EnragedAtNothingSegmentedUnitAIStateWrite extends BaseSegmentedUnitAIState {
    readonly type: defines.segmented_unit_ai_state.enraged_at_nothing
    /**
     * The map tick when the segmented unit was last attacked. Controls how long the segmented unit will remain enraged before returning to one of the non-enraged states. See {@link import("factorio:prototype").SegmentedUnitPrototype#enraged_duration SegmentedUnitPrototype::enraged_duration}.
     */
    readonly last_damage_time: MapTick
    /**
     * Read-only. The number of ticks the segmented unit will remain enraged before transitioning to one of the non-enraged states. This field is provided as a convenience when reading the AI state but is not used during parsing.
     */
    readonly remaining_time: MapTick
    /**
     * The arbitrary position the segmented unit is navigating to while searching for a nearby attack target.
     */
    readonly destination: MapPosition | MapPositionArray
  }
  /**
   * A structure describing the state of a {@link LuaSegmentedUnit}'s AI.
   *
   * Other attributes may be specified depending on `type`:
   * - {@link defines.segmented_unit_ai_state.patrolling}: {@link PatrollingSegmentedUnitAIState}
   * - {@link defines.segmented_unit_ai_state.investigating}: {@link InvestigatingSegmentedUnitAIState}
   * - {@link defines.segmented_unit_ai_state.attacking}: {@link AttackingSegmentedUnitAIState}
   * - {@link defines.segmented_unit_ai_state.enraged_at_target}: {@link EnragedAtTargetSegmentedUnitAIState}
   * - {@link defines.segmented_unit_ai_state.enraged_at_nothing}: {@link EnragedAtNothingSegmentedUnitAIState}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SegmentedUnitAIState.html Online documentation}
   */
  export type SegmentedUnitAIState =
    | PatrollingSegmentedUnitAIState
    | InvestigatingSegmentedUnitAIState
    | AttackingSegmentedUnitAIState
    | EnragedAtTargetSegmentedUnitAIState
    | EnragedAtNothingSegmentedUnitAIState
  /**
   * Write form of {@link SegmentedUnitAIState}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SegmentedUnitAIState.html Online documentation}
   */
  export type SegmentedUnitAIStateWrite =
    | PatrollingSegmentedUnitAIStateWrite
    | InvestigatingSegmentedUnitAIStateWrite
    | AttackingSegmentedUnitAIStateWrite
    | EnragedAtTargetSegmentedUnitAIStateWrite
    | EnragedAtNothingSegmentedUnitAIStateWrite
  export interface LogisticsNetworkSupplyCounts {
    /**
     * Number of available items in the storage members.
     */
    readonly "storage": uint32
    /**
     * Number of available items in the passive provider members.
     */
    readonly "passive-provider": uint32
    /**
     * Number of available items in the buffer members.
     */
    readonly "buffer": uint32
    /**
     * Number of available items in the active provider members.
     */
    readonly "active-provider": uint32
  }
  export interface LogisticsNetworkSupplyPoints {
    readonly "storage": LuaLogisticPoint[]
    readonly "passive-provider": LuaLogisticPoint[]
    readonly "buffer": LuaLogisticPoint[]
    readonly "active-provider": LuaLogisticPoint[]
  }
  export interface PlaceAsTileResult {
    /**
     * The tile prototype.
     */
    readonly result: LuaTilePrototype
    readonly condition_size: uint32
    readonly condition: CollisionMask
    readonly invert: boolean
    readonly tile_condition: LuaTilePrototype[]
  }
  export interface AddRecordData {
    /**
     * One of station or rail must be given.
     */
    readonly station?: string
    readonly rail?: LuaEntity
    /**
     * When `rail` is given, this can be provided to further narrow down direction from which that rail should be approached.
     */
    readonly rail_direction?: defines.rail_direction
    /**
     * Defaults to `false`.
     */
    readonly temporary?: boolean
    /**
     * Defaults to `false`.
     */
    readonly created_by_interrupt?: boolean
    /**
     * Defaults to `true`.
     */
    readonly allows_unloading?: boolean
    readonly wait_conditions?: readonly WaitConditionWrite[]
    /**
     * If record position is not given, the record is appended.
     */
    readonly index?: ScheduleRecordPosition
  }
  export interface EntitySearchFilters {
    readonly area?: BoundingBoxWrite | BoundingBoxArray
    /**
     * Has precedence over area field.
     */
    readonly position?: MapPosition | MapPositionArray
    /**
     * If given with position, will return all entities within the radius of the position.
     */
    readonly radius?: double
    /**
     * An empty array means nothing matches the name filter.
     */
    readonly name?: EntityID | readonly EntityID[]
    /**
     * An empty array means nothing matches the type filter.
     */
    readonly type?: string | readonly string[]
    /**
     * An empty array means nothing matches the ghost_name filter.
     */
    readonly ghost_name?: EntityID | readonly EntityID[]
    /**
     * An empty array means nothing matches the ghost_type filter.
     */
    readonly ghost_type?: string | readonly string[]
    readonly direction?: defines.direction | readonly defines.direction[]
    readonly collision_mask?: CollisionLayerID | readonly CollisionLayerID[] | Record<CollisionLayerID, true>
    readonly force?: ForceSet
    readonly to_be_deconstructed?: boolean
    readonly to_be_upgraded?: boolean
    readonly limit?: uint32
    readonly is_military_target?: boolean
    readonly has_item_inside?: ItemWithQualityID
    readonly quality?: QualityConditionWrite
    /**
     * Whether the filters should be inverted.
     */
    readonly invert?: boolean
  }
  export interface TileSearchFilters {
    readonly area?: BoundingBoxWrite | BoundingBoxArray
    /**
     * Ignored if not given with radius.
     */
    readonly position?: MapPosition | MapPositionArray
    /**
     * If given with position, will return all tiles within the radius of the position.
     */
    readonly radius?: double
    /**
     * An empty array means nothing matches the name filter.
     */
    readonly name?: TileID | readonly TileID[]
    readonly limit?: uint32
    readonly has_hidden_tile?: boolean
    /**
     * Can be further filtered by supplying a `force` filter.
     */
    readonly has_double_hidden_tile?: boolean
    /**
     * Can be further filtered by supplying a `force` filter.
     */
    readonly has_tile_ghost?: boolean
    /**
     * Can be further filtered by supplying a `force` filter.
     */
    readonly to_be_deconstructed?: boolean
    readonly collision_mask?: CollisionLayerID | readonly CollisionLayerID[] | Record<CollisionLayerID, true>
    readonly force?: ForceSet
    /**
     * If the filters should be inverted.
     */
    readonly invert?: boolean
  }
  /**
   * Same as {@link Color}, but red, green, blue and alpha values can be any floating point number, without any special handling of the range [1, 255].
   * @see ColorModifierArray
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ColorModifier.html Online documentation}
   */
  export interface ColorModifier {
    readonly r?: float
    readonly g?: float
    readonly b?: float
    readonly a?: float
  }
  /**
   * Array form of {@link ColorModifier}.
   * @see ColorModifier
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ColorModifier.html Online documentation}
   */
  export type ColorModifierArray = readonly [r: double, g: double, b: double, a?: double]
  export interface Decorative {
    /**
     * The name of the decorative prototype.
     */
    readonly name: string
    readonly position: TilePosition | TilePositionArray
    readonly amount: uint8
  }
  export interface DecorativeResult {
    readonly position: TilePosition
    readonly decorative: LuaDecorativePrototype
    readonly amount: uint32
  }
  /**
   * An area defined using the map editor.
   * @see ScriptAreaWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptArea.html Online documentation}
   */
  export interface ScriptArea {
    readonly area: BoundingBox
    readonly name: string
    readonly color: Color
    readonly id: uint32
  }
  /**
   * Write form of {@link ScriptArea}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptArea.html Online documentation}
   */
  export interface ScriptAreaWrite {
    readonly area: BoundingBoxWrite | BoundingBoxArray
    readonly name: string
    readonly color: Color | ColorArray
    readonly id: uint32
  }
  /**
   * A position defined using the map editor.
   * @see ScriptPositionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptPosition.html Online documentation}
   */
  export interface ScriptPosition {
    readonly position: MapPosition
    readonly name: string
    readonly color: Color
    readonly id: uint32
  }
  /**
   * Write form of {@link ScriptPosition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ScriptPosition.html Online documentation}
   */
  export interface ScriptPositionWrite {
    readonly position: MapPosition | MapPositionArray
    readonly name: string
    readonly color: Color | ColorArray
    readonly id: uint32
  }
  export interface Pollutant {
    /**
     * If nil, pollution is disabled.
     */
    readonly pollutant?: LuaAirbornePollutantPrototype
  }
  /**
   * A table used to define a manual shape for a piece of equipment.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentPoint.html Online documentation}
   */
  export interface EquipmentPoint {
    readonly x: uint32
    readonly y: uint32
  }
  /**
   * Screen coordinates of a GUI element in a {@link LuaGui}. This uses the same format as {@link TilePosition}, meaning it can be specified either with or without explicit keys.
   * @see GuiLocationArray
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GuiLocation.html Online documentation}
   */
  export interface GuiLocation {
    readonly x: int32
    readonly y: int32
  }
  /**
   * Array form of {@link GuiLocation}.
   * @see GuiLocation
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GuiLocation.html Online documentation}
   */
  export type GuiLocationArray = readonly [int32, int32]
  export interface TabAndContent {
    readonly tab: LuaGuiElement
    readonly content: LuaGuiElement
  }
  export interface GuiAnchor {
    readonly gui: defines.relative_gui_type
    readonly position: defines.relative_gui_position
    /**
     * If provided, only anchors the GUI element when the opened things type matches the type.
     */
    readonly type?: string
    /**
     * If provided, only anchors the GUI element when the opened thing matches the name. `name` takes precedence over `names`.
     */
    readonly name?: string
    /**
     * If provided, only anchors the GUI element when the opened thing matches one of the names. When reading an anchor, `names` is always populated.
     */
    readonly names?: string[]
    /**
     * Defaults to `"only_real"`.
     */
    readonly ghost_mode?: "both" | "only_ghosts" | "only_real"
  }
  /**
   * Either `icon`, `text`, or both must be provided.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ChartTagSpec.html Online documentation}
   */
  export interface ChartTagSpec {
    readonly position: MapPosition | MapPositionArray
    readonly icon?: SignalIDWrite
    readonly text?: string
    readonly last_user?: PlayerIdentification
  }
  export interface LogisticGroup {
    readonly members: LuaLogisticSection[]
    readonly filters: LogisticFilter[]
  }
  export interface EnergyAndCapacityPair {
    /**
     * Total energy stored inside of matching accumulators
     */
    readonly energy: double
    /**
     * Total capacity of matching accumulators
     */
    readonly capacity: double
  }
  export interface PrototypeHistory {
    /**
     * The mod that created this prototype.
     */
    readonly created: string
    /**
     * The mods that changed this prototype in the order they changed it.
     */
    readonly changed: string[]
  }
  export interface SpawnPointDefinition {
    /**
     * Evolution factor for which this weight applies.
     */
    readonly evolution_factor: double
    /**
     * Probability of spawning this unit at this evolution factor.
     */
    readonly weight: double
  }
  export interface UnitSpawnDefinition {
    /**
     * Prototype name of the unit that would be spawned.
     */
    readonly unit: string
    /**
     * The points at which to spawn the unit.
     */
    readonly spawn_points: SpawnPointDefinition[]
  }
  export interface InventoryWithCustomStackSizeSpecification {
    readonly stack_size_multiplier: double
    readonly stack_size_min: ItemCountType
    readonly stack_size_max: ItemCountType
    readonly stack_size_override: Record<string, ItemCountType>
    readonly with_bar: boolean
  }
  export interface TrainFilter {
    /**
     * Train ID filter
     */
    readonly train_id?: uint32
    /**
     * Surface the train must be on in order to pass
     */
    readonly surface?: SurfaceIdentification
    /**
     * Train must contain at least one rolling stock of this force to pass
     */
    readonly force?: ForceID
    /**
     * Train must contain a rolling stock of any of provided prototype to pass
     */
    readonly stock?: EntityID | readonly EntityID[]
    /**
     * Train must have at least that many stocks to pass
     */
    readonly min_stocks?: uint32
    /**
     * Train must have at most that many stocks to pass
     */
    readonly max_stocks?: uint32
    /**
     * Checks if train is moving (has speed != 0) or not moving.
     */
    readonly is_moving?: boolean
    /**
     * Checks if train has a passenger.
     */
    readonly has_passenger?: boolean
    /**
     * Checks if train is in manual controller.
     */
    readonly is_manual?: boolean
    /**
     * Train must belong to a group of a given name.
     */
    readonly group?: string
  }
  export interface TrainStopFilter {
    /**
     * Surface the train stop must be on in order to pass
     */
    readonly surface?: SurfaceIdentification
    /**
     * ForceID the train stop must have to pass
     */
    readonly force?: ForceID
    /**
     * Checks if train stop is full (trains count >= trains limit or disabled) or not full.
     */
    readonly is_full?: boolean
    /**
     * Checks if train stop has a rail next to it.
     */
    readonly is_connected_to_rail?: boolean
    /**
     * If given, only train stops of this type will pass
     */
    readonly type?: EntityID | readonly EntityID[]
    /**
     * Train stop must belong to given station name to pass
     */
    readonly station_name?: string | readonly string[]
    /**
     * If train stop has limit set by control behavior
     */
    readonly limit_set_by_control_behavior?: boolean
    /**
     * If train stop is disabled by a control behavior
     */
    readonly is_disabled?: boolean
  }
  /**
   * A `string` specifying the type of request for {@link LuaTrainManager#request_train_path LuaTrainManager::request_train_path}.
   *
   * ## Union members
   * - `"path"`: The method will return {@link TrainPathFinderOneGoalResult}.
   * - `"any-goal-accessible"`: The method will return {@link TrainPathFinderOneGoalResult}.
   * - `"all-goals-accessible"`: The method will return {@link TrainPathAllGoalsResult}.
   * - `"all-goals-penalties"`: The method will return {@link TrainPathAllGoalsResult} with `penalties`.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrainPathRequestType.html Online documentation}
   */
  export type TrainPathRequestType = "path" | "any-goal-accessible" | "all-goals-accessible" | "all-goals-penalties"
  /**
   * ## Union members
   * - {@link TrainStopGoal}
   * - {@link RailEndGoal}
   * - {@link LuaRailEnd}
   * - {@link LuaEntity}: Only if it points at train-stop that is connected to a rail.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrainPathFinderGoal.html Online documentation}
   */
  export type TrainPathFinderGoal = TrainStopGoal | RailEndGoal | LuaRailEnd | LuaEntity
  export interface TrainStopGoal {
    /**
     * Train stop target. Must be connected to rail ({@link LuaEntity#connected_rail LuaEntity::connected_rail} returns valid LuaEntity).
     */
    readonly train_stop: LuaEntity
    /**
     * Goal priority. If not provided, defaults to {@link LuaEntity#train_stop_priority LuaEntity::train_stop_priority} of provided train_stop.
     */
    readonly priority?: uint8
  }
  export interface RailEndGoal {
    /**
     * Rail target.
     */
    readonly rail: LuaEntity
    readonly direction: defines.rail_direction
    /**
     * Goal priority. If not provided, defaults to 50.
     */
    readonly priority?: uint8
  }
  export interface RailEndStart {
    readonly rail: LuaEntity
    readonly direction: defines.rail_direction
    /**
     * Defaults to `true`. Providing false will cause the pathfinder to reject a path that starts here and ends in the same segment as the path would be too short to provide correct alignment with a goal.
     */
    readonly allow_path_within_segment?: boolean
    /**
     * Defaults to `false`.
     */
    readonly is_front?: boolean
    /**
     * Start priority. Defaults to `50`.
     */
    readonly priority?: uint8
  }
  export interface TrainPathFinderOneGoalResult {
    /**
     * True if found path.
     */
    readonly found_path: boolean
    /**
     * If path was found, provides index of the specific goal to which the path goes to.
     */
    readonly goal_index?: uint32
    /**
     * If path was found, provides index of the specific start from which the path to target goes from
     */
    readonly start_index?: uint32
    /**
     * Penalty of the path to goal if path was found.
     */
    readonly penalty?: double
    /**
     * If path was found, tells if the path was reached from the train's front end or from {@link RailEndStart} with {@link RailEndStart#is_front RailEndStart::is_front} set.
     */
    readonly is_front?: boolean
    /**
     * If path was found and search was of type `"path"`, provides total length of all rails of the path.
     */
    readonly total_length?: double
    /**
     * Only if search was of type `"path"`, `return_path` was set to true and path was found. Contains all rails in order that are part of the found path.
     */
    readonly path?: LuaEntity[]
    /**
     * Amount of steps pathfinder performed. This is a measure of how expensive this search was.
     */
    readonly steps_count: uint32
  }
  export interface TrainPathAllGoalsResult {
    /**
     * Amount of goals that are accessible.
     */
    readonly amount_accessible: uint32
    /**
     * Array of the same length as requested goals: each field will tell if related goal is accessible for the train.
     */
    readonly accessible: boolean[]
    /**
     * Array of the same length as requested goals. Only present if request type was `"all-goals-penalties"`.
     */
    readonly penalties?: double[]
    /**
     * Amount of steps pathfinder performed. This is a measure of how expensive this search was.
     */
    readonly steps_count: uint32
  }
  export interface CutsceneWaypoint {
    /**
     * Position to pan the camera to.
     */
    readonly position?: MapPosition | MapPositionArray
    /**
     * Entity or unit group to pan the camera to.
     */
    readonly target?: LuaEntity | LuaCommandable
    /**
     * How many ticks it will take to reach this waypoint from the previous one.
     */
    readonly transition_time: uint32
    /**
     * Time in ticks to wait before moving to the next waypoint.
     */
    readonly time_to_wait: uint32
    /**
     * Zoom level to be set when the waypoint is reached. When not specified, the previous waypoint's zoom is used.
     */
    readonly zoom?: double
  }
  export interface Alert {
    /**
     * The tick this alert was created.
     */
    readonly tick: MapTick
    readonly target?: LuaEntity
    readonly prototype?: LuaEntityPrototype
    readonly position?: MapPosition
    /**
     * The SignalID used for a custom alert. Only present for custom alerts.
     */
    readonly icon?: SignalID
    /**
     * The message for a custom alert. Only present for custom alerts.
     */
    readonly message?: LocalisedString
  }
  /**
   * @see QuickBarSlotWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/QuickBarSlot.html Online documentation}
   */
  export interface QuickBarSlot {
    /**
     * Type of slot content
     */
    readonly type: "record" | "remote" | "filter" | "item"
    /**
     * Only present and mandatory when `type` is `record`.
     */
    readonly record?: LuaRecord
    /**
     * Only present and mandatory when `type` is `remote` or `filter`. Name must be present (cannot be a quality only item filter).
     */
    readonly filter?: ItemFilter
    /**
     * Only present and mandatory  when `type` is `remote`. Entities must be spider-vehicles.
     */
    readonly selection?: LuaEntity[]
    /**
     * Only present and mandatory when `type` is `item`.
     */
    readonly item?: LuaItem
  }
  /**
   * Write form of {@link QuickBarSlot}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/QuickBarSlot.html Online documentation}
   */
  export interface QuickBarSlotWrite {
    /**
     * Type of slot content
     */
    readonly type: "record" | "remote" | "filter" | "item"
    /**
     * Only present and mandatory when `type` is `record`.
     */
    readonly record?: LuaRecord
    /**
     * Only present and mandatory when `type` is `remote` or `filter`. Name must be present (cannot be a quality only item filter).
     */
    readonly filter?: ItemFilterWrite
    /**
     * Only present and mandatory  when `type` is `remote`. Entities must be spider-vehicles.
     */
    readonly selection?: LuaEntity[]
    /**
     * Only present and mandatory when `type` is `item`.
     */
    readonly item?: LuaItem
  }
  export interface DragTarget {
    readonly target_entity: LuaEntity
    /**
     * Identifier of the wire connector from which the wire is being dragged.
     */
    readonly wire_connector_id: defines.wire_connector_id
  }
  export interface DisplayResolution {
    readonly width: uint32
    readonly height: uint32
  }
  export interface NeighbourConnectableConnection {
    readonly position: MapPosition
    readonly direction: defines.direction
    /**
     * Entity to which this connection is connected to, if any.
     */
    readonly target?: LuaEntity
    /**
     * Whether connected entity is real or ghost.
     */
    readonly target_real?: boolean
    /**
     * If multiple connections are connected to the same target, only one connection is marked as first and provides neighbour bonuses.
     */
    readonly first?: boolean
  }
  /**
   * Valid values are from 1 up to {@link LuaEntity#fluids_count LuaEntity::fluids_count}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidStorageIndex.html Online documentation}
   */
  export type FluidStorageIndex = uint32
  export interface FluidBoxNeighbourRecord {
    readonly entity: LuaEntity
    readonly index: FluidStorageIndex
  }
  /**
   * A single pipe connection for a given fluidbox.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PipeConnection.html Online documentation}
   */
  export interface PipeConnection {
    readonly flow_direction: FluidFlowDirection
    readonly connection_type: PipeConnectionType
    /**
     * The absolute position of this connection within the entity.
     */
    readonly position: MapPosition
    /**
     * The absolute position of the connection's intended target.
     */
    readonly target_position: MapPosition
    /**
     * The connected fluidbox, if any.
     */
    readonly target?: LuaEntity
    /**
     * The index of the target fluidbox, if any.
     */
    readonly target_fluidbox_index?: uint32
    /**
     * The index of the target fluidbox pipe connection, if any.
     */
    readonly target_pipe_connection_index?: uint32
  }
  export interface FluidBoxConnectionRecord {
    readonly this_linked_connection_id: uint32
    readonly other_entity: LuaEntity
    readonly other_linked_connection_id: uint32
  }
  export interface BeamTarget {
    /**
     * The target entity.
     */
    readonly entity?: LuaEntity
    /**
     * The target position.
     */
    readonly position?: MapPosition
  }
  export interface RollingStockDrawData {
    readonly position: MapPosition
    readonly orientation: RealOrientation
    readonly slope: float
    readonly height: float
  }
  /**
   * @see LabStoredDurabilityWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LabStoredDurability.html Online documentation}
   */
  export interface LabStoredDurability {
    /**
     * Quality of the currently consumed item.
     */
    readonly quality?: LuaQualityPrototype
    /**
     * Amount of durability stored. Must be >= 0.
     */
    readonly durability: double
  }
  /**
   * Write form of {@link LabStoredDurability}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LabStoredDurability.html Online documentation}
   */
  export interface LabStoredDurabilityWrite {
    /**
     * Quality of the currently consumed item.
     */
    readonly quality?: QualityID
    /**
     * Amount of durability stored. Must be >= 0.
     */
    readonly durability: double
  }
  export interface HeatConnectionDefinition {
    readonly position: Vector
    readonly direction: defines.direction
  }
  /**
   * All base prototype types.
   *
   * ## Union members
   * - `"custom-input"`
   * - `"equipment-grid"`
   * - `"entity"`
   * - `"particle"`
   * - `"item"`
   * - `"collision-layer"`
   * - `"airborne-pollutant"`
   * - `"tile"`
   * - `"decorative"`
   * - `"recipe-category"`
   * - `"item-group"`
   * - `"item-subgroup"`
   * - `"recipe"`
   * - `"fluid"`
   * - `"ammo-category"`
   * - `"fuel-category"`
   * - `"resource-category"`
   * - `"technology"`
   * - `"noise-function"`
   * - `"noise-expression"`
   * - `"autoplace-control"`
   * - `"equipment"`
   * - `"damage-type"`
   * - `"virtual-signal"`
   * - `"achievement"`
   * - `"module-category"`
   * - `"equipment-category"`
   * - `"mod-setting"`
   * - `"trivial-smoke"`
   * - `"asteroid-chunk"`
   * - `"quality"`
   * - `"surface-property"`
   * - `"space-location"`
   * - `"space-connection"`
   * - `"procession-layer-inheritance-group"`
   * - `"procession"`
   * - `"active-trigger"`
   * - `"shortcut"`
   * - `"burner-usage"`
   * - `"surface"`
   * - `"mod-data"`
   * - `"custom-event"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/IDType.html Online documentation}
   */
  export type IDType =
    | "custom-input"
    | "equipment-grid"
    | "entity"
    | "particle"
    | "item"
    | "collision-layer"
    | "airborne-pollutant"
    | "tile"
    | "decorative"
    | "recipe-category"
    | "item-group"
    | "item-subgroup"
    | "recipe"
    | "fluid"
    | "ammo-category"
    | "fuel-category"
    | "resource-category"
    | "technology"
    | "noise-function"
    | "noise-expression"
    | "autoplace-control"
    | "equipment"
    | "damage-type"
    | "virtual-signal"
    | "achievement"
    | "module-category"
    | "equipment-category"
    | "mod-setting"
    | "trivial-smoke"
    | "asteroid-chunk"
    | "quality"
    | "surface-property"
    | "space-location"
    | "space-connection"
    | "procession-layer-inheritance-group"
    | "procession"
    | "active-trigger"
    | "shortcut"
    | "burner-usage"
    | "surface"
    | "mod-data"
    | "custom-event"
  export interface BlueprintQualityID {
    /**
     * The name of the quality prototype. Defaults to `"normal"`.
     */
    readonly name?: string
  }
  /**
   * An item prototype with optional quality specification.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintItemIDAndQualityIDPair.html Online documentation}
   */
  export interface BlueprintItemIDAndQualityIDPair {
    /**
     * Item prototype name.
     */
    readonly name: string
    /**
     * Quality prototype name. Defaults to "normal".
     */
    readonly quality?: string
  }
  export interface ItemIDFilter {
    /**
     * The item name.
     */
    readonly name: string
    /**
     * The name of the quality.
     */
    readonly quality?: string
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorStringRead
  }
  /**
   * @see EntityIDFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityIDFilter.html Online documentation}
   */
  export interface EntityIDFilter {
    /**
     * The entity name.
     */
    readonly name: string
    /**
     * The name of the quality.
     */
    readonly quality?: string
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorStringRead
  }
  /**
   * Write form of {@link EntityIDFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityIDFilter.html Online documentation}
   */
  export interface EntityIDFilterWrite {
    /**
     * The entity name.
     */
    readonly name: string
    /**
     * The name of the quality.
     */
    readonly quality?: string
    /**
     * The quality comparison type.
     */
    readonly comparator?: ComparatorString
  }
  /**
   * A set of flags. Active flags are in the dictionary as `true`, while inactive flags aren't present at all.
   *
   * By default, none of these flags are set.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityPrototypeFlags.html Online documentation}
   */
  export type EntityPrototypeFlags = {
    readonly [T in EntityPrototypeFlag]?: true
  }
  /**
   * A `string` specifying an entity prototype flag.
   *
   * ## Union members
   * - `"not-rotatable"`: Prevents the entity from being rotated before or after placement.
   * - `"placeable-neutral"`: Determines the default force when placing entities in the map editor and using the "AUTO" option for the force.
   * - `"placeable-player"`: Determines the default force when placing entities in the map editor and using the "AUTO" option for the force.
   * - `"placeable-enemy"`: Determines the default force when placing entities in the map editor and using the "AUTO" option for the force.
   * - `"placeable-off-grid"`: Determines whether the entity needs to be aligned with the invisible grid within the world. Most entities are confined in this way, with a few exceptions such as trees and land mines.
   * - `"player-creation"`: Makes it possible to blueprint, deconstruct, and repair the entity (which can be turned off again using the specific flags). Makes it possible for the biter AI to target the entity as a distraction. Enables dust to automatically be created when building the entity. If the entity does not have a `map_color` set, this flag makes the entity appear on the map with the default color specified by the UtilityConstants.
   * - `"building-direction-8-way"`: Uses 45 degree angle increments when selecting direction.
   * - `"filter-directions"`: Used to automatically detect the proper direction of the entity if possible. Used by the pump, train stop, and train signal by default.
   * - `"get-by-unit-number"`: When set, entity will be possible to obtain by using {@link LuaGameScript#get_entity_by_unit_number LuaGameScript::get_entity_by_unit_number}.
   * - `"breaths-air"`: Used to specify that the entity breathes air, and is thus affected by poison.
   * - `"not-repairable"`: Used to specify that the entity can not be 'healed' by repair packs.
   * - `"not-on-map"`: Prevents the entity from being drawn on the map.
   * - `"not-deconstructable"`: Prevents the entity from being deconstructed.
   * - `"not-blueprintable"`: Prevents the entity from being part of a blueprint.
   * - `"always-show"`: Always show the entity in selection lists/Factoriopedia.
   * - `"hide-alt-info"`: Hides the alt-info of this entity when in alt-mode.
   * - `"not-flammable"`: Does not apply fire stickers to the entity.
   * - `"no-automated-item-removal"`: Prevents inserters and loaders from taking items from this entity.
   * - `"no-automated-item-insertion"`: Prevents inserters and loaders from inserting items into this entity.
   * - `"no-copy-paste"`: Prevents the entity from being copy-pasted.
   * - `"not-selectable-in-game"`: Disallows selection of the entity even when a selection box is specified for other reasons. For example, selection boxes are used to determine the size of outlines to be shown when highlighting entities inside electric pole ranges.
   * - `"not-upgradable"`: Prevents the entity from being selected by the upgrade planner.
   * - `"not-in-kill-statistics"`: Prevents the entity from being shown in the kill statistics.
   * - `"building-direction-16-way"`
   * - `"no-logistic-connection"`: For entities with control behavior that supports logistic connection, if this flag is set then entity will not be able to connect to logistic network.
   * - `"snap-to-rail-support-spot"`
   * - `"not-in-made-in"`: Prevents the entity from being shown in the "made in" list in recipe tooltips and Factoriopedia.
   * - `"not-in-bonus-gui"`: Prevents the entity from being shown in the bonus GUI.
   * - `"not-in-mined-by"`: Prevents the entity from being shown in the mined-by tooltip of resources.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityPrototypeFlag.html Online documentation}
   */
  export type EntityPrototypeFlag =
    | "not-rotatable"
    | "placeable-neutral"
    | "placeable-player"
    | "placeable-enemy"
    | "placeable-off-grid"
    | "player-creation"
    | "building-direction-8-way"
    | "filter-directions"
    | "get-by-unit-number"
    | "breaths-air"
    | "not-repairable"
    | "not-on-map"
    | "not-deconstructable"
    | "not-blueprintable"
    | "always-show"
    | "hide-alt-info"
    | "not-flammable"
    | "no-automated-item-removal"
    | "no-automated-item-insertion"
    | "no-copy-paste"
    | "not-selectable-in-game"
    | "not-upgradable"
    | "not-in-kill-statistics"
    | "building-direction-16-way"
    | "no-logistic-connection"
    | "snap-to-rail-support-spot"
    | "not-in-made-in"
    | "not-in-bonus-gui"
    | "not-in-mined-by"
  /**
   * A single filter used by an infinity-pipe type entity.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/InfinityPipeFilter.html Online documentation}
   */
  export interface InfinityPipeFilter {
    /**
     * Name of the fluid.
     */
    readonly name: string
    /**
     * The fill percentage the pipe (for example `0.5` for 50%). Can't be negative.
     */
    readonly percentage?: double
    /**
     * The temperature of the fluid. Defaults to the default/minimum temperature of the fluid.
     */
    readonly temperature?: double
    /**
     * Defaults to `"at-least"`.
     */
    readonly mode?: "at-least" | "at-most" | "exactly" | "add" | "remove"
  }
  export interface ProgrammableSpeakerInstrument {
    readonly name: string
    readonly notes: string[]
  }
  export interface ExplosionDefinition {
    readonly name: LuaEntityPrototype
    readonly offset: Vector
  }
  /**
   * @see ProgrammableSpeakerParametersWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerParameters.html Online documentation}
   */
  export interface ProgrammableSpeakerParameters {
    readonly playback_volume: float
    readonly playback_mode: ProgrammableSpeakerPlaybackMode
    readonly allow_polyphony: boolean
    readonly volume_controlled_by_signal: boolean
    readonly volume_signal_id: SignalID
  }
  /**
   * Write form of {@link ProgrammableSpeakerParameters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerParameters.html Online documentation}
   */
  export interface ProgrammableSpeakerParametersWrite {
    readonly playback_volume: float
    readonly playback_mode: ProgrammableSpeakerPlaybackMode
    readonly allow_polyphony: boolean
    readonly volume_controlled_by_signal: boolean
    readonly volume_signal_id: SignalIDWrite
  }
  /**
   * Specifies from where the programmable speaker's sound will be heard.
   *
   * ## Union members
   * - `"local"`: The sound can be heard within the audible range around the speaker.
   * - `"surface"`: The sound can be heard anywhere on the speaker's surface.
   * - `"global"`: The sound can be heard everywhere.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerPlaybackMode.html Online documentation}
   */
  export type ProgrammableSpeakerPlaybackMode = "local" | "surface" | "global"
  /**
   * @see ProgrammableSpeakerAlertParametersWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerAlertParameters.html Online documentation}
   */
  export interface ProgrammableSpeakerAlertParameters {
    readonly show_alert: boolean
    readonly show_on_map: boolean
    readonly icon_signal_id: SignalID
    readonly alert_message: string
  }
  /**
   * Write form of {@link ProgrammableSpeakerAlertParameters}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerAlertParameters.html Online documentation}
   */
  export interface ProgrammableSpeakerAlertParametersWrite {
    readonly show_alert: boolean
    readonly show_on_map: boolean
    readonly icon_signal_id: SignalIDWrite
    readonly alert_message: string
  }
  export interface ProgrammableSpeakerCircuitParameters {
    readonly signal_value_is_pitch: boolean
    readonly stop_playing_sounds: boolean
    readonly instrument_id: uint32
    readonly note_id: uint32
  }
  export interface BlueprintMiningDrillFilter {
    readonly filters?: SlotFilter[]
    /**
     * Defaults to `"whitelist"`.
     */
    readonly mode?: "whitelist" | "blacklist"
  }
  /**
   * ## Union members
   * - `"at-least"`
   * - `"at-most"`
   * - `"exactly"`
   * - `"add"`
   * - `"remove"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/HeatSettingMode.html Online documentation}
   */
  export type HeatSettingMode = "at-least" | "at-most" | "exactly" | "add" | "remove"
  /**
   * The settings used by a heat-interface type entity.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/HeatSetting.html Online documentation}
   */
  export interface HeatSetting {
    /**
     * The target temperature. Defaults to the minimum temperature of the heat buffer.
     */
    readonly temperature?: double
    /**
     * Defaults to `"at-least"`.
     */
    readonly mode?: HeatSettingMode
  }
  /**
   * ## Union members
   * - `"west-to-east"`
   * - `"north-to-south"`
   * - `"east-to-west"`
   * - `"south-to-north"`
   * - `"west-to-north"`
   * - `"north-to-east"`
   * - `"east-to-south"`
   * - `"south-to-west"`
   * - `"west-to-south"`
   * - `"north-to-west"`
   * - `"east-to-north"`
   * - `"south-to-east"`
   * - `"west-to-none"`
   * - `"none-to-east"`
   * - `"east-to-none"`
   * - `"none-to-west"`
   * - `"north-to-none"`
   * - `"none-to-south"`
   * - `"south-to-none"`
   * - `"none-to-north"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CliffOrientation.html Online documentation}
   */
  export type CliffOrientation =
    | "west-to-east"
    | "north-to-south"
    | "east-to-west"
    | "south-to-north"
    | "west-to-north"
    | "north-to-east"
    | "east-to-south"
    | "south-to-west"
    | "west-to-south"
    | "north-to-west"
    | "east-to-north"
    | "south-to-east"
    | "west-to-none"
    | "none-to-east"
    | "east-to-none"
    | "none-to-west"
    | "north-to-none"
    | "none-to-south"
    | "south-to-none"
    | "none-to-north"
  /**
   * Defines the mode of operation for a {@link import("factorio:prototype").ValvePrototype ValvePrototype}.
   *
   * ## Union members
   * - `"one-way"`: Fluid will flow if input level > output level.
   * - `"overflow"`: Fluid will flow if input level > {@link import("factorio:prototype").ValvePrototype#threshold ValvePrototype::threshold} and input level > output level.
   * - `"top-up"`: Fluid will flow if output level < {@link import("factorio:prototype").ValvePrototype#threshold ValvePrototype::threshold} and input level > output level.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ValveMode.html Online documentation}
   */
  export type ValveMode = "one-way" | "overflow" | "top-up"
  /**
   * ## Union members
   * - `"fresh-first"`
   * - `"spoiled-first"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintSpoilPriority.html Online documentation}
   */
  export type BlueprintSpoilPriority = "fresh-first" | "spoiled-first"
  /**
   * ## Union members
   * - `"fresh-first"`
   * - `"none"`
   * - `"spoiled-first"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpoilPriority.html Online documentation}
   */
  export type SpoilPriority = "fresh-first" | "none" | "spoiled-first"
  export interface SpiderLegSpecification {
    /**
     * Name of the spider leg prototype.
     */
    readonly leg: string
    readonly mount_position: Vector
    readonly ground_position: Vector
    readonly leg_hit_the_ground_trigger?: TriggerEffectItem[]
    readonly leg_hit_the_ground_when_attacking_trigger?: TriggerEffectItem[]
    readonly walking_group: uint8
  }
  export interface SpiderEngineSpecification {
    readonly legs: SpiderLegSpecification[]
    readonly walking_group_overlap: float
  }
  /**
   * @see BlueprintInfinityInventorySettingsWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintInfinityInventorySettings.html Online documentation}
   */
  export interface BlueprintInfinityInventorySettings {
    readonly filters?: InfinityInventoryFilter[]
    /**
     * Defaults to `false`.
     */
    readonly remove_unfiltered_items?: boolean
  }
  /**
   * Write form of {@link BlueprintInfinityInventorySettings}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintInfinityInventorySettings.html Online documentation}
   */
  export interface BlueprintInfinityInventorySettingsWrite {
    readonly filters?: readonly InfinityInventoryFilterWrite[]
    /**
     * Defaults to `false`.
     */
    readonly remove_unfiltered_items?: boolean
  }
  export interface VehicleAutomaticTargetingParameters {
    readonly auto_target_without_gunner: boolean
    readonly auto_target_with_gunner: boolean
  }
  export interface ItemInventoryPositions {
    /**
     * A list of stacks into which items should be inserted.
     */
    readonly in_inventory?: InventoryPosition[]
    /**
     * Defaults to `0`. Number of items to request for the equipment grid. When the items arrive they will be used to revive the first matching ghost equipment.
     */
    readonly grid_count?: ItemCountType
  }
  export interface InventoryPosition {
    /**
     * The ID of the inventory to insert into.
     */
    readonly inventory: defines.inventory
    /**
     * The stack index of the inventory to insert into. Uses 0-based indexing, in contrast to the 1-based indexing of most other inventory-related functions.
     */
    readonly stack: ItemStackIndex
    /**
     * How many items to insert. Defaults to `1`.
     */
    readonly count?: ItemCountType
  }
  export interface ThrusterPerformancePoint {
    readonly fluid_volume: double
    readonly fluid_usage: double
    readonly effectivity: double
  }
  /**
   * Defines an item type that a blueprint entity will request.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintInsertPlan.html Online documentation}
   */
  export interface BlueprintInsertPlan {
    /**
     * The prototype name and quality of the item to request.
     */
    readonly id: BlueprintItemIDAndQualityIDPair
    /**
     * Describes the inventories to insert these items into.
     */
    readonly items: ItemInventoryPositions
  }
  export interface NeighbourConnectableConnectionDefinition {
    readonly location: MapLocation
    readonly category: string
    readonly neighbour_category: string[]
  }
  export interface NeighbourConnectable {
    readonly affected_by_direction: boolean
    readonly neighbour_search_distance: float
    readonly connections: NeighbourConnectableConnectionDefinition[]
  }
  export interface MarketIngredient {
    /**
     * Prototype name of the required item.
     */
    readonly name: string
    /**
     * Normal quality will be used if not specified.
     */
    readonly quality?: string
    /**
     * Count of the item. Cannot be 0.
     */
    readonly count: ItemCountType
  }
  /**
   * A single offer on a market entity.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Offer.html Online documentation}
   */
  export interface Offer {
    /**
     * List of prices.
     */
    readonly price?: MarketIngredient[]
    /**
     * The action that will take place when a player accepts the offer. Usually a `"give-item"` modifier.
     */
    readonly offer: TechnologyModifier
  }
  export interface CustomEntityStatus {
    readonly diode: defines.entity_status_diode
    readonly label: LocalisedString
  }
  export interface SmokeSource {
    readonly name: string
    readonly frequency: float
    readonly offset: float
    readonly position?: Vector
    readonly north_position?: Vector
    readonly north_east_position?: Vector
    readonly east_position?: Vector
    readonly south_east_position?: Vector
    readonly south_position?: Vector
    readonly south_west_position?: Vector
    readonly west_position?: Vector
    readonly north_west_position?: Vector
    readonly deviation?: MapPosition
    readonly starting_frame: uint16
    readonly starting_frame_deviation: uint16
    readonly height: float
    readonly height_deviation: float
    readonly starting_vertical_speed: float
    readonly starting_vertical_speed_deviation: float
    readonly vertical_speed_slowdown: float
  }
  export interface PerceivedPerformance {
    readonly minimum: double
    readonly maximum: double
    readonly performance_to_activity_rate: double
  }
  /**
   * A single filter used by an infinity-filters instance.
   * @see InfinityInventoryFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/InfinityInventoryFilter.html Online documentation}
   */
  export interface InfinityInventoryFilter {
    /**
     * Name of the item. When reading a filter, this is a string.
     */
    readonly name: LuaItemPrototype
    /**
     * Quality of the item. Defaults to `"normal"`. When reading a filter, this is a string.
     */
    readonly quality?: LuaQualityPrototype
    /**
     * The count of the filter. Defaults to 0.
     */
    readonly count?: ItemCountType
    /**
     * Defaults to `"at-least"`.
     */
    readonly mode?: "at-least" | "at-most" | "exactly"
    /**
     * The index of this filter in the filters list. Not required when writing a filter.
     */
    readonly index?: uint32
  }
  /**
   * Write form of {@link InfinityInventoryFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/InfinityInventoryFilter.html Online documentation}
   */
  export interface InfinityInventoryFilterWrite {
    /**
     * Name of the item. When reading a filter, this is a string.
     */
    readonly name: ItemID
    /**
     * Quality of the item. Defaults to `"normal"`. When reading a filter, this is a string.
     */
    readonly quality?: QualityID
    /**
     * The count of the filter. Defaults to 0.
     */
    readonly count?: ItemCountType
    /**
     * Defaults to `"at-least"`.
     */
    readonly mode?: "at-least" | "at-most" | "exactly"
    /**
     * The index of this filter in the filters list. Not required when writing a filter.
     */
    readonly index?: uint32
  }
  export interface RadiusVisualisationSpecification {
    readonly distance: double
    readonly offset: Vector
    readonly draw_in_cursor: boolean
    readonly draw_on_selection: boolean
    readonly distance_quality_multiplier?: Record<string, double>
  }
  export interface Resistance {
    /**
     * Absolute damage decrease.
     */
    readonly decrease: float
    /**
     * Percentual damage decrease. Expected range is from 0 to 1, e.g. 0.5 is 50%.
     */
    readonly percent: float
  }
  /**
   * Used to specify what type of damage and how much damage something deals.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DamageParameters.html Online documentation}
   */
  export interface DamageParameters {
    readonly amount: float
    readonly type: string
  }
  export type SoundCategory =
    | "utility"
    | "ambient"
    | "tile-walking"
    | "tile-mined"
    | "tile-build-small"
    | "tile-build-medium"
    | "tile-build-large"
    | "entity-build"
    | "entity-mined"
    | "entity-mining"
    | "entity-rotated"
    | "entity-open"
    | "entity-close"
    | "item-open"
    | "item-close"
    | "item-pick"
    | "item-drop"
    | "item-move"
  /**
   * It can be either the name of a {@link import("factorio:prototype").SoundPrototype SoundPrototype} defined in the data stage, or a path in the form `"type/name"`. The latter option can be sorted into four categories.
   *
   * The validity of a SoundPath can be verified at runtime using {@link LuaHelpers#is_valid_sound_path LuaHelpers::is_valid_sound_path}.
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/SoundPath.html > The utility and ambient types each contain general use sound prototypes defined by the game itself.}
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/SoundPath.html > The following types can be combined with any tile name as long as its prototype defines the corresponding sound.}
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/SoundPath.html > The following types can be combined with any entity name as long as its prototype defines the corresponding sound.}
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/SoundPath.html > The following types can be combined with any item name as long as its prototype defines the corresponding sound.}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SoundPath.html Online documentation}
   */
  export type SoundPath = (string & { _?: never }) | `${SoundCategory}/${string}`
  /**
   * Defines which slider in the game's sound settings affects the volume of this sound. Furthermore, some sound types are mixed differently than others, e.g. zoom level effects are applied.
   *
   * ## Union members
   * - `"game-effect"`
   * - `"gui-effect"`
   * - `"ambient"`
   * - `"environment"`
   * - `"walking"`
   * - `"alert"`
   * - `"wind"`
   * - `"world-ambient"`
   * - `"weapon"`
   * - `"explosion"`
   * - `"enemy"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SoundType.html Online documentation}
   */
  export type SoundType =
    | "game-effect"
    | "gui-effect"
    | "ambient"
    | "environment"
    | "walking"
    | "alert"
    | "wind"
    | "world-ambient"
    | "weapon"
    | "explosion"
    | "enemy"
  export interface CompiledLogisticFilter {
    readonly index: LogisticFilterIndex
    /**
     * The type of the logistic filter.
     */
    readonly type?: SignalIDType
    /**
     * Name of the logistic filter.
     */
    readonly name?: string
    /**
     * The prototype name of the quality. `nil` for any quality.
     */
    readonly quality?: string
    /**
     * The comparator for quality. `nil` if any quality.
     */
    readonly comparator?: ComparatorStringRead
    readonly count: int32
    readonly max_count?: ItemCountType
    /**
     * Defaults to 0.
     */
    readonly minimum_delivery_count?: ItemCountType
    /**
     * From which sources items should be requested for space platforms.
     */
    readonly request_from?: RequestFromLocation
  }
  /**
   * ## Union members
   * - `"active-provider"`
   * - `"passive-provider"`
   * - `"requester"`
   * - `"storage"`
   * - `"buffer"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticMode.html Online documentation}
   */
  export type LogisticMode = "active-provider" | "passive-provider" | "requester" | "storage" | "buffer"
  /**
   * @see BlueprintLogisticFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintLogisticFilter.html Online documentation}
   */
  export interface BlueprintLogisticFilter {
    readonly index: LogisticFilterIndex
    /**
     * The type of the logistic filter.
     */
    readonly type?: SignalIDType
    /**
     * Name of the logistic filter.
     */
    readonly name?: string
    /**
     * The prototype name of the quality. `nil` for any quality.
     */
    readonly quality?: string
    /**
     * The comparator for quality. `nil` if any quality.
     */
    readonly comparator?: ComparatorStringRead
    readonly count: int32
    readonly max_count?: ItemCountType
    /**
     * Defaults to `0`.
     */
    readonly minimum_delivery_count?: ItemCountType
    readonly import_from?: string
    /**
     * From which sources items should be requested for space platforms. Defaults to `"planet"`.
     */
    readonly request_from?: RequestFromLocation
  }
  /**
   * Write form of {@link BlueprintLogisticFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintLogisticFilter.html Online documentation}
   */
  export interface BlueprintLogisticFilterWrite {
    readonly index: LogisticFilterIndex
    /**
     * The type of the logistic filter.
     */
    readonly type?: SignalIDType
    /**
     * Name of the logistic filter.
     */
    readonly name?: string
    /**
     * The prototype name of the quality. `nil` for any quality.
     */
    readonly quality?: string
    /**
     * The comparator for quality. `nil` if any quality.
     */
    readonly comparator?: ComparatorString
    readonly count: int32
    readonly max_count?: ItemCountType
    /**
     * Defaults to `0`.
     */
    readonly minimum_delivery_count?: ItemCountType
    readonly import_from?: string
    /**
     * From which sources items should be requested for space platforms. Defaults to `"planet"`.
     */
    readonly request_from?: RequestFromLocation
  }
  /**
   * @see BlueprintLogisticSectionsWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintLogisticSections.html Online documentation}
   */
  export interface BlueprintLogisticSections {
    readonly sections?: LogisticSection[]
    /**
     * Defaults to `false`.
     */
    readonly trash_not_requested?: boolean
    /**
     * Defaults to `false`.
     */
    readonly request_from_buffers?: boolean
  }
  /**
   * Write form of {@link BlueprintLogisticSections}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BlueprintLogisticSections.html Online documentation}
   */
  export interface BlueprintLogisticSectionsWrite {
    readonly sections?: readonly LogisticSectionWrite[]
    /**
     * Defaults to `false`.
     */
    readonly trash_not_requested?: boolean
    /**
     * Defaults to `false`.
     */
    readonly request_from_buffers?: boolean
  }
  /**
   * @see LogisticSectionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticSection.html Online documentation}
   */
  export interface LogisticSection {
    readonly index: uint8
    readonly filters?: BlueprintLogisticFilter[]
    readonly group?: string
    /**
     * Defaults to 1.
     */
    readonly multiplier?: float
    /**
     * Defaults to true.
     */
    readonly active?: boolean
  }
  /**
   * Write form of {@link LogisticSection}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticSection.html Online documentation}
   */
  export interface LogisticSectionWrite {
    readonly index: uint8
    readonly filters?: readonly BlueprintLogisticFilterWrite[]
    readonly group?: string
    /**
     * Defaults to 1.
     */
    readonly multiplier?: float
    /**
     * Defaults to true.
     */
    readonly active?: boolean
  }
  /**
   * @see LogisticSectionsWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticSections.html Online documentation}
   */
  export interface LogisticSections {
    readonly sections?: LogisticSection[]
    /**
     * Defaults to `false`.
     */
    readonly trash_not_requested?: boolean
  }
  /**
   * Write form of {@link LogisticSections}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticSections.html Online documentation}
   */
  export interface LogisticSectionsWrite {
    readonly sections?: readonly LogisticSectionWrite[]
    /**
     * Defaults to `false`.
     */
    readonly trash_not_requested?: boolean
  }
  /**
   * ## Union members
   * - {@link LuaItemPrototype}
   * - {@link LuaFluidPrototype}
   * - {@link LuaRecipePrototype}
   * - {@link LuaEntityPrototype}
   * - {@link LuaTilePrototype}
   * - {@link LuaSpaceLocationPrototype}
   * - {@link LuaTechnologyPrototype}: Does not actually have an entry in Factoriopedia.
   * - {@link LuaAmmoCategoryPrototype}
   * - {@link LuaSpaceConnectionPrototype}
   * - {@link LuaAsteroidChunkPrototype}
   * - {@link LuaVirtualSignalPrototype}
   * - {@link LuaSurfacePrototype}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FactoriopediaID.html Online documentation}
   */
  export type FactoriopediaID =
    | LuaItemPrototype
    | LuaFluidPrototype
    | LuaRecipePrototype
    | LuaEntityPrototype
    | LuaTilePrototype
    | LuaSpaceLocationPrototype
    | LuaTechnologyPrototype
    | LuaAmmoCategoryPrototype
    | LuaSpaceConnectionPrototype
    | LuaAsteroidChunkPrototype
    | LuaVirtualSignalPrototype
    | LuaSurfacePrototype
  /**
   * Direction of a {@link LuaGuiElement#direction LuaGuiElement's} layout.
   *
   * ## Union members
   * - `"horizontal"`
   * - `"vertical"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GuiDirection.html Online documentation}
   */
  export type GuiDirection = "horizontal" | "vertical"
  export interface AttackParameterFluid {
    /**
     * Name of the {@link LuaFluidPrototype}.
     */
    readonly type: string
    /**
     * Multiplier applied to the damage of an attack.
     */
    readonly damage_modifier: double
  }
  export interface GunShift4Way {
    readonly north: Vector
    readonly east: Vector
    readonly south: Vector
    readonly west: Vector
  }
  /**
   * Common attributes to all variants of {@link TriggerItem}.
   */
  export interface BaseTriggerItem {
    readonly type: "direct" | "area" | "line" | "cluster"
    readonly action_delivery?: TriggerDelivery[]
    /**
     * The trigger will only affect entities that contain any of these flags.
     */
    readonly entity_flags?: EntityPrototypeFlags
    readonly ignore_collision_condition: boolean
    /**
     * The trigger will only affect entities that would collide with given collision mask.
     */
    readonly collision_mask: CollisionMask
    readonly trigger_target_mask: TriggerTargetMask
    /**
     * If `"enemy"`, the trigger will only affect entities whose force is different from the attacker's and for which there is no cease-fire set. `"ally"` is the opposite of `"enemy"`.
     */
    readonly force: ForceCondition
    readonly repeat_count: uint32
    readonly probability: float
  }
  /**
   * `"area"` variant of {@link TriggerItem}.
   */
  export interface AreaTriggerItem extends BaseTriggerItem {
    readonly type: "area"
    readonly radius: double
    readonly trigger_from_target: boolean
    readonly target_entities: boolean
    readonly target_enemies: boolean
    readonly collision_mode: "distance-from-collision-box" | "distance-from-center"
    readonly show_in_tooltip: boolean
  }
  /**
   * `"cluster"` variant of {@link TriggerItem}.
   */
  export interface ClusterTriggerItem extends BaseTriggerItem {
    readonly type: "cluster"
    readonly cluster_count: uint32
    readonly distance: float
    readonly distance_deviation: float
  }
  /**
   * `"direct"` variant of {@link TriggerItem}.
   */
  export interface DirectTriggerItem extends BaseTriggerItem {
    readonly type: "direct"
    readonly filter_enabled: boolean
  }
  /**
   * `"line"` variant of {@link TriggerItem}.
   */
  export interface LineTriggerItem extends BaseTriggerItem {
    readonly type: "line"
    readonly range: double
    readonly width: double
    readonly range_effects: TriggerEffectItem[]
  }
  /**
   * Base attributes: {@link BaseTriggerItem}
   *
   * Other attributes may be specified depending on `type`:
   * - `"area"`: {@link AreaTriggerItem}
   * - `"cluster"`: {@link ClusterTriggerItem}
   * - `"direct"`: {@link DirectTriggerItem}
   * - `"line"`: {@link LineTriggerItem}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TriggerItem.html Online documentation}
   */
  export type TriggerItem = AreaTriggerItem | ClusterTriggerItem | DirectTriggerItem | LineTriggerItem
  export type CircularProjectileCreationSpecification = (readonly [RealOrientation, Vector])[]
  export interface TriggerModifierData {
    readonly damage_modifier?: float
    readonly damage_addition?: float
    readonly radius_modifier?: float
  }
  /**
   * Refers to tints defined in {@link import("factorio:prototype").TilePrototype#particle_tints TilePrototype::particle_tints}.
   *
   * ## Union members
   * - `"primary"`
   * - `"secondary"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ApplyTileTint.html Online documentation}
   */
  export type ApplyTileTint = "primary" | "secondary"
  /**
   * A set of trigger target masks.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TriggerTargetMask.html Online documentation}
   */
  export type TriggerTargetMask = Record<string, true>
  export interface AttackReactionItem {
    readonly range: float
    readonly action?: TriggerItem
    readonly reaction_modifier: float
    readonly damage_type?: LuaDamagePrototype
  }
  /**
   * Common attributes to all variants of {@link TriggerDelivery}.
   */
  export interface BaseTriggerDelivery {
    readonly type: "instant" | "projectile" | "beam" | "stream" | "artillery" | "chain" | "delayed"
    readonly source_effects: TriggerEffectItem[]
    readonly target_effects: TriggerEffectItem[]
  }
  /**
   * `"artillery"` variant of {@link TriggerDelivery}.
   */
  export interface ArtilleryTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "artillery"
    readonly projectile: string
    readonly starting_speed: float
    readonly starting_speed_deviation: float
    readonly direction_deviation: float
    readonly range_deviation: float
    readonly trigger_fired_artillery: boolean
  }
  /**
   * `"beam"` variant of {@link TriggerDelivery}.
   */
  export interface BeamTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "beam"
    readonly beam: string
    readonly add_to_shooter: boolean
    readonly max_length: uint32
    readonly duration: uint32
    readonly destroy_with_source_or_target: boolean
    readonly source_offset: Vector
  }
  /**
   * `"chain"` variant of {@link TriggerDelivery}.
   */
  export interface ChainTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "chain"
    readonly chain: string
  }
  /**
   * `"delayed"` variant of {@link TriggerDelivery}.
   */
  export interface DelayedTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "delayed"
    readonly delayed_trigger: string
  }
  /**
   * `"projectile"` variant of {@link TriggerDelivery}.
   */
  export interface ProjectileTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "projectile"
    readonly projectile: string
    readonly starting_speed: float
    readonly starting_speed_deviation: float
    readonly direction_deviation: float
    readonly range_deviation: float
    readonly max_range: double
    readonly min_range: double
    readonly inherit_speed: boolean
  }
  /**
   * `"stream"` variant of {@link TriggerDelivery}.
   */
  export interface StreamTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "stream"
    readonly stream: string
    readonly source_offset: Vector
  }
  /**
   * Variants of {@link TriggerDelivery} with no additional attributes.
   */
  export interface OtherTriggerDelivery extends BaseTriggerDelivery {
    readonly type: "instant"
  }
  /**
   * Base attributes: {@link BaseTriggerDelivery}
   *
   * Other attributes may be specified depending on `type`:
   * - `"artillery"`: {@link ArtilleryTriggerDelivery}
   * - `"beam"`: {@link BeamTriggerDelivery}
   * - `"chain"`: {@link ChainTriggerDelivery}
   * - `"delayed"`: {@link DelayedTriggerDelivery}
   * - `"projectile"`: {@link ProjectileTriggerDelivery}
   * - `"stream"`: {@link StreamTriggerDelivery}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TriggerDelivery.html Online documentation}
   */
  export type TriggerDelivery =
    | ArtilleryTriggerDelivery
    | BeamTriggerDelivery
    | ChainTriggerDelivery
    | DelayedTriggerDelivery
    | ProjectileTriggerDelivery
    | StreamTriggerDelivery
    | OtherTriggerDelivery
  export interface TriggerEffectWithCooldown {
    /**
     * The travel distance between triggers that the triggerer must travel between effects.
     */
    readonly distance_cooldown: double
    /**
     * The travel distance between triggers that the triggerer must travel between effects.
     */
    readonly initial_distance_cooldown: double
    /**
     * The number of ticks that elapse between triggers.
     */
    readonly time_cooldown: MapTick
    /**
     * The initial amount of time to wait before triggering the effect for the first time.
     */
    readonly initial_time_cooldown: MapTick
    readonly effect: TriggerEffectItem[]
  }
  export interface DamageTypeFilters {
    /**
     * Whether this is a whitelist or a blacklist of damage types. `true` means whitelist.
     */
    readonly whitelist: boolean
    /**
     * The damage types to filter for. The value in the dictionary is meaningless and exists just to allow for easy lookup.
     */
    readonly types: Record<string, true>
  }
  /**
   * Used by {@link TriggerEffectItem}.
   *
   * ## Union members
   * - `"damage"`
   * - `"damage-tile"`
   * - `"create-entity"`
   * - `"create-explosion"`
   * - `"create-fire"`
   * - `"create-smoke"`
   * - `"create-trivial-smoke"`
   * - `"create-asteroid-chunk"`
   * - `"create-particle"`
   * - `"create-sticker"`
   * - `"create-decorative"`
   * - `"nested-result"`
   * - `"play-sound"`
   * - `"push-back"`
   * - `"destroy-cliffs"`
   * - `"show-explosion-on-chart"`
   * - `"insert-item"`
   * - `"script"`
   * - `"set-tile"`
   * - `"invoke-tile-trigger"`
   * - `"destroy-decoratives"`
   * - `"camera-effect"`
   * - `"activate-impact"`
   * - `"create-pollution"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TriggerEffectItemType.html Online documentation}
   */
  export type TriggerEffectItemType =
    | "damage"
    | "damage-tile"
    | "create-entity"
    | "create-explosion"
    | "create-fire"
    | "create-smoke"
    | "create-trivial-smoke"
    | "create-asteroid-chunk"
    | "create-particle"
    | "create-sticker"
    | "create-decorative"
    | "nested-result"
    | "play-sound"
    | "push-back"
    | "destroy-cliffs"
    | "show-explosion-on-chart"
    | "insert-item"
    | "script"
    | "set-tile"
    | "invoke-tile-trigger"
    | "destroy-decoratives"
    | "camera-effect"
    | "activate-impact"
    | "create-pollution"
  /**
   * Common attributes to all variants of {@link TriggerEffectItem}.
   */
  export interface BaseTriggerEffectItem {
    readonly type: TriggerEffectItemType
    readonly repeat_count: uint16
    readonly repeat_count_deviation: uint16
    readonly probability: float
    readonly affects_target: boolean
    readonly show_in_tooltip: boolean
    readonly damage_type_filters?: DamageTypeFilters
  }
  /**
   * `"activate-impact"` variant of {@link TriggerEffectItem}.
   */
  export interface ActivateImpactTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "activate-impact"
    readonly deliver_category: string
  }
  /**
   * `"camera-effect"` variant of {@link TriggerEffectItem}.
   */
  export interface CameraEffectTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "camera-effect"
    readonly duration: uint8
    readonly ease_in_duration: uint8
    readonly ease_out_duration: uint8
    readonly delay: uint8
    readonly full_strength_max_distance: uint16
    readonly max_distance: uint16
    readonly strength: float
  }
  /**
   * `"create-asteroid-chunk"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateAsteroidChunkTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-asteroid-chunk"
    readonly asteroid_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
  }
  /**
   * `"create-decorative"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateDecorativeTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-decorative"
    readonly decorative: string
    readonly spawn_min: uint16
    readonly spawn_max: uint16
    readonly spawn_min_radius: float
    readonly spawn_max_radius: float
    readonly radius_curve: float
    readonly apply_projection: boolean
    readonly spread_evenly: boolean
  }
  /**
   * `"create-entity"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateEntityTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-entity"
    readonly entity_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
    readonly rotate_offsets: boolean
    readonly trigger_created_entity: boolean
    readonly check_buildability: boolean
    readonly only_when_visible: boolean
    readonly tile_collision_mask: CollisionMask
    readonly as_enemy: boolean
    readonly ignore_no_enemies_mode: boolean
    readonly protected: boolean
    readonly find_non_colliding_position: boolean
    readonly abort_if_over_space: boolean
    readonly non_colliding_search_radius: double
    readonly non_colliding_search_precision: double
    readonly non_colliding_fail_result?: TriggerItem[]
  }
  /**
   * `"create-explosion"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateExplosionTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-explosion"
    readonly entity_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
    readonly rotate_offsets: boolean
    readonly trigger_created_entity: boolean
    readonly check_buildability: boolean
    readonly only_when_visible: boolean
    readonly tile_collision_mask: CollisionMask
    readonly as_enemy: boolean
    readonly ignore_no_enemies_mode: boolean
    readonly protected: boolean
    readonly find_non_colliding_position: boolean
    readonly abort_if_over_space: boolean
    readonly non_colliding_search_radius: double
    readonly non_colliding_search_precision: double
    readonly non_colliding_fail_result?: TriggerItem[]
    readonly max_movement_distance: float
    readonly max_movement_distance_deviation: float
    readonly inherit_movement_distance_from_projectile: boolean
    readonly cycle_while_moving: boolean
  }
  /**
   * `"create-fire"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateFireTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-fire"
    readonly entity_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
    readonly rotate_offsets: boolean
    readonly trigger_created_entity: boolean
    readonly check_buildability: boolean
    readonly only_when_visible: boolean
    readonly tile_collision_mask: CollisionMask
    readonly as_enemy: boolean
    readonly ignore_no_enemies_mode: boolean
    readonly protected: boolean
    readonly find_non_colliding_position: boolean
    readonly abort_if_over_space: boolean
    readonly non_colliding_search_radius: double
    readonly non_colliding_search_precision: double
    readonly non_colliding_fail_result?: TriggerItem[]
    readonly initial_ground_flame_count?: uint8
  }
  /**
   * `"create-particle"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateParticleTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-particle"
    readonly particle_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
    readonly tile_collision_mask: CollisionMask
    readonly initial_height: float
    readonly initial_height_deviation: float
    readonly initial_vertical_speed: float
    readonly initial_vertical_speed_deviation: float
    readonly speed_from_center: float
    readonly speed_from_center_deviation: float
    readonly frame_speed: float
    readonly frame_speed_deviation: float
    readonly movement_multiplier: float
    readonly tail_length?: uint8
    readonly tail_length_deviation?: uint8
    readonly tail_width?: float
    readonly rotate_offsets: boolean
    readonly only_when_visible: boolean
    readonly tint?: Color
    readonly apply_tile_tint?: ApplyTileTint
  }
  /**
   * `"create-pollution"` variant of {@link TriggerEffectItem}.
   */
  export interface CreatePollutionTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-pollution"
    readonly amount: double
    readonly entity?: string
    readonly use_entity_from_trigger: boolean
  }
  /**
   * `"create-smoke"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateSmokeTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-smoke"
    readonly entity_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
    readonly rotate_offsets: boolean
    readonly trigger_created_entity: boolean
    readonly check_buildability: boolean
    readonly only_when_visible: boolean
    readonly tile_collision_mask: CollisionMask
    readonly as_enemy: boolean
    readonly ignore_no_enemies_mode: boolean
    readonly protected: boolean
    readonly find_non_colliding_position: boolean
    readonly abort_if_over_space: boolean
    readonly non_colliding_search_radius: double
    readonly non_colliding_search_precision: double
    readonly non_colliding_fail_result?: TriggerItem[]
    readonly initial_height: float
    readonly speed: Vector
    readonly speed_multiplier: float
    readonly speed_multiplier_deviation: float
    readonly starting_frame: float
    readonly starting_frame_deviation: float
    readonly speed_from_center: float
    readonly speed_from_center_deviation: float
  }
  /**
   * `"create-sticker"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateStickerTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-sticker"
    readonly sticker: string
    readonly trigger_created_entity: boolean
  }
  /**
   * `"create-trivial-smoke"` variant of {@link TriggerEffectItem}.
   */
  export interface CreateTrivialSmokeTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "create-trivial-smoke"
    readonly smoke_name: string
    readonly offsets: Vector[]
    readonly offset_deviation: BoundingBox
    readonly initial_height: float
    readonly max_radius?: float
    readonly speed: Vector
    readonly speed_multiplier: float
    readonly speed_multiplier_deviation: float
    readonly starting_frame: float
    readonly starting_frame_deviation: float
    readonly speed_from_center: float
    readonly speed_from_center_deviation: float
  }
  /**
   * `"damage"` variant of {@link TriggerEffectItem}.
   */
  export interface DamageTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "damage"
    readonly damage: DamageParameters
    readonly apply_damage_to_trees: boolean
    readonly vaporize: boolean
    readonly use_substitute: boolean
    readonly lower_distance_threshold: uint16
    readonly upper_distance_threshold: uint16
    readonly lower_damage_modifier: float
    readonly upper_damage_modifier: float
  }
  /**
   * `"damage-tile"` variant of {@link TriggerEffectItem}.
   */
  export interface DamageTileTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "damage-tile"
    readonly damage: DamageParameters
    readonly radius: float
  }
  /**
   * `"destroy-cliffs"` variant of {@link TriggerEffectItem}.
   */
  export interface DestroyCliffsTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "destroy-cliffs"
    readonly radius: float
  }
  /**
   * `"destroy-decoratives"` variant of {@link TriggerEffectItem}.
   */
  export interface DestroyDecorativesTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "destroy-decoratives"
    readonly radius: float
    readonly from_render_layer: RenderLayer
    readonly to_render_layer: RenderLayer
    readonly include_soft_decoratives: boolean
    readonly include_decals: boolean
    readonly invoke_decorative_trigger: boolean
    readonly decoratives_with_trigger_only: boolean
  }
  /**
   * `"insert-item"` variant of {@link TriggerEffectItem}.
   */
  export interface InsertItemTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "insert-item"
    readonly item: string
    readonly quality: string
    readonly count: ItemCountType
  }
  /**
   * `"invoke-tile-trigger"` variant of {@link TriggerEffectItem}.
   */
  export interface InvokeTileTriggerTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "invoke-tile-trigger"
    readonly tile_collision_mask: CollisionMask
  }
  /**
   * `"nested-result"` variant of {@link TriggerEffectItem}.
   */
  export interface NestedResultTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "nested-result"
    readonly action: TriggerItem[]
  }
  /**
   * `"play-sound"` variant of {@link TriggerEffectItem}.
   */
  export interface PlaySoundTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "play-sound"
    readonly min_distance: float
    readonly max_distance: float
    readonly play_on_target_position: boolean
  }
  /**
   * `"push-back"` variant of {@link TriggerEffectItem}.
   */
  export interface PushBackTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "push-back"
    readonly distance: float
  }
  /**
   * `"script"` variant of {@link TriggerEffectItem}.
   */
  export interface ScriptTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "script"
    readonly effect_id: string
  }
  /**
   * `"set-tile"` variant of {@link TriggerEffectItem}.
   */
  export interface SetTileTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "set-tile"
    readonly tile_name: string
    readonly radius: float
    readonly apply_projection: boolean
    readonly apply_on_space_platform: boolean
    readonly tile_collision_mask: CollisionMask
  }
  /**
   * `"show-explosion-on-chart"` variant of {@link TriggerEffectItem}.
   */
  export interface ShowExplosionOnChartTriggerEffectItem extends BaseTriggerEffectItem {
    readonly type: "show-explosion-on-chart"
    readonly scale: float
  }
  /**
   * Base attributes: {@link BaseTriggerEffectItem}
   *
   * Other attributes may be specified depending on `type`:
   * - `"activate-impact"`: {@link ActivateImpactTriggerEffectItem}
   * - `"camera-effect"`: {@link CameraEffectTriggerEffectItem}
   * - `"create-asteroid-chunk"`: {@link CreateAsteroidChunkTriggerEffectItem}
   * - `"create-decorative"`: {@link CreateDecorativeTriggerEffectItem}
   * - `"create-entity"`: {@link CreateEntityTriggerEffectItem}
   * - `"create-explosion"`: {@link CreateExplosionTriggerEffectItem}
   * - `"create-fire"`: {@link CreateFireTriggerEffectItem}
   * - `"create-particle"`: {@link CreateParticleTriggerEffectItem}
   * - `"create-pollution"`: {@link CreatePollutionTriggerEffectItem}
   * - `"create-smoke"`: {@link CreateSmokeTriggerEffectItem}
   * - `"create-sticker"`: {@link CreateStickerTriggerEffectItem}
   * - `"create-trivial-smoke"`: {@link CreateTrivialSmokeTriggerEffectItem}
   * - `"damage"`: {@link DamageTriggerEffectItem}
   * - `"damage-tile"`: {@link DamageTileTriggerEffectItem}
   * - `"destroy-cliffs"`: {@link DestroyCliffsTriggerEffectItem}
   * - `"destroy-decoratives"`: {@link DestroyDecorativesTriggerEffectItem}
   * - `"insert-item"`: {@link InsertItemTriggerEffectItem}
   * - `"invoke-tile-trigger"`: {@link InvokeTileTriggerTriggerEffectItem}
   * - `"nested-result"`: {@link NestedResultTriggerEffectItem}
   * - `"play-sound"`: {@link PlaySoundTriggerEffectItem}
   * - `"push-back"`: {@link PushBackTriggerEffectItem}
   * - `"script"`: {@link ScriptTriggerEffectItem}
   * - `"set-tile"`: {@link SetTileTriggerEffectItem}
   * - `"show-explosion-on-chart"`: {@link ShowExplosionOnChartTriggerEffectItem}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TriggerEffectItem.html Online documentation}
   */
  export type TriggerEffectItem =
    | ActivateImpactTriggerEffectItem
    | CameraEffectTriggerEffectItem
    | CreateAsteroidChunkTriggerEffectItem
    | CreateDecorativeTriggerEffectItem
    | CreateEntityTriggerEffectItem
    | CreateExplosionTriggerEffectItem
    | CreateFireTriggerEffectItem
    | CreateParticleTriggerEffectItem
    | CreatePollutionTriggerEffectItem
    | CreateSmokeTriggerEffectItem
    | CreateStickerTriggerEffectItem
    | CreateTrivialSmokeTriggerEffectItem
    | DamageTriggerEffectItem
    | DamageTileTriggerEffectItem
    | DestroyCliffsTriggerEffectItem
    | DestroyDecorativesTriggerEffectItem
    | InsertItemTriggerEffectItem
    | InvokeTileTriggerTriggerEffectItem
    | NestedResultTriggerEffectItem
    | PlaySoundTriggerEffectItem
    | PushBackTriggerEffectItem
    | ScriptTriggerEffectItem
    | SetTileTriggerEffectItem
    | ShowExplosionOnChartTriggerEffectItem
  /**
   * Common attributes to all variants of {@link AttackParameters}.
   */
  export interface BaseAttackParameters {
    /**
     * The type of AttackParameter.
     */
    readonly type: "projectile" | "stream" | "beam"
    /**
     * Maximum range of attack.
     */
    readonly range: float
    /**
     * Minimum range of attack. Used with flamethrower turrets to prevent self-immolation.
     */
    readonly min_range: float
    /**
     * Defines how the range is determined.
     */
    readonly range_mode: RangeMode
    /**
     * When searching for the nearest enemy to attack, `fire_penalty` is added to the enemy's distance if they are on fire.
     */
    readonly fire_penalty: float
    /**
     * When searching for an enemy to attack, a higher `rotate_penalty` will discourage targeting enemies that would take longer to turn to face.
     */
    readonly rotate_penalty: float
    /**
     * When searching for an enemy to attack, a higher `health_penalty` will discourage targeting enemies with high health ratio. A negative penalty will do the opposite.
     */
    readonly health_penalty: float
    /**
     * When searching for an enemy to attack, a higher `threatening_asteroid_penalty` will discourage targeting asteroids that pose a threat. A negative penalty will do the opposite.
     */
    readonly threatening_asteroid_penalty: float
    /**
     * If less than `range`, the entity will choose a random distance between `range` and `min_attack_distance` and attack from that distance. Used for spitters.
     */
    readonly min_attack_distance: float
    /**
     * The arc that the entity can attack in as a fraction of a circle. A value of `1` means the full 360 degrees.
     */
    readonly turn_range: float
    /**
     * Multiplier applied to the damage of an attack.
     */
    readonly damage_modifier: float
    /**
     * Multiplier applied to the ammo consumption of an attack.
     */
    readonly ammo_consumption_modifier: float
    /**
     * Minimum amount of ticks between shots. If this is less than `1`, multiple shots can be performed per tick.
     */
    readonly cooldown: float
    /**
     * Number of ticks it takes for the weapon to actually shoot after it has been ordered to do so.
     */
    readonly warmup: uint32
    readonly movement_slow_down_factor: double
    readonly movement_slow_down_cooldown: float
    readonly ammo_type?: AmmoType
    /**
     * List of the names of compatible {@link LuaAmmoCategoryPrototype LuaAmmoCategoryPrototypes}.
     */
    readonly ammo_categories?: string[]
  }
  /**
   * `"projectile"` variant of {@link AttackParameters}.
   */
  export interface ProjectileAttackParameters extends BaseAttackParameters {
    readonly type: "projectile"
    readonly projectile_center: Vector
    readonly projectile_creation_distance: float
    readonly projectile_orientation_offset: float
    readonly shell_particle?: CircularParticleCreationSpecification
    readonly projectile_creation_parameters?: CircularProjectileCreationSpecification
  }
  /**
   * `"stream"` variant of {@link AttackParameters}.
   */
  export interface StreamAttackParameters extends BaseAttackParameters {
    readonly type: "stream"
    readonly gun_barrel_length: float
    readonly gun_center_shift: GunShift4Way
    readonly fluid_consumption: float
    readonly fluids?: AttackParameterFluid[]
    readonly projectile_creation_parameters?: CircularProjectileCreationSpecification
  }
  /**
   * Variants of {@link AttackParameters} with no additional attributes.
   */
  export interface OtherAttackParameters extends BaseAttackParameters {
    readonly type: "beam"
  }
  /**
   * Base attributes: {@link BaseAttackParameters}
   *
   * Other attributes may be specified depending on `type`:
   * - `"projectile"`: {@link ProjectileAttackParameters}
   * - `"stream"`: {@link StreamAttackParameters}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AttackParameters.html Online documentation}
   */
  export type AttackParameters = ProjectileAttackParameters | StreamAttackParameters | OtherAttackParameters
  /**
   * ## Union members
   * - `"left"`
   * - `"none"`
   * - `"right"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SplitterPriority.html Online documentation}
   */
  export type SplitterPriority = "left" | "none" | "right"
  /**
   * A string that specifies where a GUI element should be.
   *
   * ## Union members
   * - `"top-left"`
   * - `"middle-left"`
   * - `"left"`: The same as `"middle-left"`
   * - `"bottom-left"`
   * - `"top-center"`
   * - `"middle-center"`
   * - `"center"`: The same as `"middle-center"`
   * - `"bottom-center"`
   * - `"top-right"`
   * - `"middle-right"`
   * - `"right"`: The same as `"middle-right"`
   * - `"bottom-right"`
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Alignment.html Online documentation}
   */
  export type Alignment =
    | "top-left"
    | "middle-left"
    | "left"
    | "bottom-left"
    | "top-center"
    | "middle-center"
    | "center"
    | "bottom-center"
    | "top-right"
    | "middle-right"
    | "right"
    | "bottom-right"
  /**
   * Types `"signal"` and `"item-group"` do not support filters.
   *
   * Filters are always used as an array of filters of a specific type. Every filter can only be used with its corresponding prototype type, and different types of prototype filters can not be mixed.
   *
   * ## Union members
   * - {@link ModSettingPrototypeFilter}
   * - {@link SpaceLocationPrototypeFilter}
   * - {@link DecorativePrototypeFilter}
   * - {@link TilePrototypeFilter}
   * - {@link AsteroidChunkPrototypeFilter}
   * - {@link ItemPrototypeFilter}
   * - {@link TechnologyPrototypeFilter}
   * - {@link RecipePrototypeFilter}
   * - {@link AchievementPrototypeFilter}
   * - {@link VirtualSignalPrototypeFilter}
   * - {@link EquipmentPrototypeFilter}
   * - {@link FluidPrototypeFilter}
   * - {@link EntityPrototypeFilter}
   * @see PrototypeFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PrototypeFilter.html Online documentation}
   */
  export type PrototypeFilter =
    | ModSettingPrototypeFilter[]
    | SpaceLocationPrototypeFilter[]
    | DecorativePrototypeFilter[]
    | TilePrototypeFilter[]
    | AsteroidChunkPrototypeFilter[]
    | ItemPrototypeFilter[]
    | TechnologyPrototypeFilter[]
    | RecipePrototypeFilter[]
    | AchievementPrototypeFilter[]
    | VirtualSignalPrototypeFilter[]
    | EquipmentPrototypeFilter[]
    | FluidPrototypeFilter[]
    | EntityPrototypeFilter[]
  /**
   * Write form of {@link PrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PrototypeFilter.html Online documentation}
   */
  export type PrototypeFilterWrite =
    | readonly ModSettingPrototypeFilter[]
    | readonly SpaceLocationPrototypeFilterWrite[]
    | readonly DecorativePrototypeFilter[]
    | readonly TilePrototypeFilterWrite[]
    | readonly AsteroidChunkPrototypeFilter[]
    | readonly ItemPrototypeFilterWrite[]
    | readonly TechnologyPrototypeFilterWrite[]
    | readonly RecipePrototypeFilterWrite[]
    | readonly AchievementPrototypeFilter[]
    | readonly VirtualSignalPrototypeFilter[]
    | readonly EquipmentPrototypeFilter[]
    | readonly FluidPrototypeFilterWrite[]
    | readonly EntityPrototypeFilterWrite[]
  /**
   * Used to filter out irrelevant event callbacks in a performant way.
   *
   * Filters are always used as an array of filters of a specific type. Every filter can only be used with its corresponding event, and different types of event filters can not be mixed.
   *
   * ## Union members
   * - {@link LuaSegmentedUnitDiedEventFilter}
   * - {@link LuaScriptRaisedTeleportedEventFilter}
   * - {@link LuaPreRobotMinedEntityEventFilter}
   * - {@link LuaScriptRaisedBuiltEventFilter}
   * - {@link LuaPlatformMinedEntityEventFilter}
   * - {@link LuaRobotBuiltEntityEventFilter}
   * - {@link LuaPrePlayerMinedEntityEventFilter}
   * - {@link LuaEntityDeconstructionCancelledEventFilter}
   * - {@link LuaPreGhostUpgradedEventFilter}
   * - {@link LuaPlatformBuiltEntityEventFilter}
   * - {@link LuaPrePlatformMinedEntityEventFilter}
   * - {@link LuaEntityClonedEventFilter}
   * - {@link LuaPlayerRepairedEntityEventFilter}
   * - {@link LuaPostEntityDiedEventFilter}
   * - {@link LuaScriptRaisedDestroySegmentedUnitEventFilter}
   * - {@link LuaSegmentedUnitDamagedEventFilter}
   * - {@link LuaPreGhostDeconstructedEventFilter}
   * - {@link LuaPlayerMinedEntityEventFilter}
   * - {@link LuaSectorScannedEventFilter}
   * - {@link LuaRobotMinedEntityEventFilter}
   * - {@link LuaEntityMarkedForDeconstructionEventFilter}
   * - {@link LuaPostSegmentedUnitDiedEventFilter}
   * - {@link LuaScriptRaisedReviveEventFilter}
   * - {@link LuaPlayerBuiltEntityEventFilter}
   * - {@link LuaUpgradeCancelledEventFilter}
   * - {@link LuaEntityDamagedEventFilter}
   * - {@link LuaEntityDiedEventFilter}
   * - {@link LuaEntityMarkedForUpgradeEventFilter}
   * - {@link LuaSegmentedUnitCreatedEventFilter}
   * - {@link LuaScriptRaisedDestroyEventFilter}
   * @see EventFilterWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EventFilter.html Online documentation}
   */
  export type EventFilter =
    | LuaSegmentedUnitDiedEventFilter[]
    | LuaScriptRaisedTeleportedEventFilter[]
    | LuaPreRobotMinedEntityEventFilter[]
    | LuaScriptRaisedBuiltEventFilter[]
    | LuaPlatformMinedEntityEventFilter[]
    | LuaRobotBuiltEntityEventFilter[]
    | LuaPrePlayerMinedEntityEventFilter[]
    | LuaEntityDeconstructionCancelledEventFilter[]
    | LuaPreGhostUpgradedEventFilter[]
    | LuaPlatformBuiltEntityEventFilter[]
    | LuaPrePlatformMinedEntityEventFilter[]
    | LuaEntityClonedEventFilter[]
    | LuaPlayerRepairedEntityEventFilter[]
    | LuaPostEntityDiedEventFilter[]
    | LuaScriptRaisedDestroySegmentedUnitEventFilter[]
    | LuaSegmentedUnitDamagedEventFilter[]
    | LuaPreGhostDeconstructedEventFilter[]
    | LuaPlayerMinedEntityEventFilter[]
    | LuaSectorScannedEventFilter[]
    | LuaRobotMinedEntityEventFilter[]
    | LuaEntityMarkedForDeconstructionEventFilter[]
    | LuaPostSegmentedUnitDiedEventFilter[]
    | LuaScriptRaisedReviveEventFilter[]
    | LuaPlayerBuiltEntityEventFilter[]
    | LuaUpgradeCancelledEventFilter[]
    | LuaEntityDamagedEventFilter[]
    | LuaEntityDiedEventFilter[]
    | LuaEntityMarkedForUpgradeEventFilter[]
    | LuaSegmentedUnitCreatedEventFilter[]
    | LuaScriptRaisedDestroyEventFilter[]
  /**
   * Write form of {@link EventFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EventFilter.html Online documentation}
   */
  export type EventFilterWrite =
    | readonly LuaSegmentedUnitDiedEventFilter[]
    | readonly LuaScriptRaisedTeleportedEventFilter[]
    | readonly LuaPreRobotMinedEntityEventFilter[]
    | readonly LuaScriptRaisedBuiltEventFilter[]
    | readonly LuaPlatformMinedEntityEventFilter[]
    | readonly LuaRobotBuiltEntityEventFilter[]
    | readonly LuaPrePlayerMinedEntityEventFilter[]
    | readonly LuaEntityDeconstructionCancelledEventFilter[]
    | readonly LuaPreGhostUpgradedEventFilter[]
    | readonly LuaPlatformBuiltEntityEventFilter[]
    | readonly LuaPrePlatformMinedEntityEventFilter[]
    | readonly LuaEntityClonedEventFilter[]
    | readonly LuaPlayerRepairedEntityEventFilter[]
    | readonly LuaPostEntityDiedEventFilter[]
    | readonly LuaScriptRaisedDestroySegmentedUnitEventFilter[]
    | readonly LuaSegmentedUnitDamagedEventFilterWrite[]
    | readonly LuaPreGhostDeconstructedEventFilter[]
    | readonly LuaPlayerMinedEntityEventFilter[]
    | readonly LuaSectorScannedEventFilter[]
    | readonly LuaRobotMinedEntityEventFilter[]
    | readonly LuaEntityMarkedForDeconstructionEventFilter[]
    | readonly LuaPostSegmentedUnitDiedEventFilter[]
    | readonly LuaScriptRaisedReviveEventFilter[]
    | readonly LuaPlayerBuiltEntityEventFilter[]
    | readonly LuaUpgradeCancelledEventFilter[]
    | readonly LuaEntityDamagedEventFilterWrite[]
    | readonly LuaEntityDiedEventFilter[]
    | readonly LuaEntityMarkedForUpgradeEventFilter[]
    | readonly LuaSegmentedUnitCreatedEventFilter[]
    | readonly LuaScriptRaisedDestroyEventFilter[]
  /**
   * @see CircuitConditionDefinitionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CircuitConditionDefinition.html Online documentation}
   */
  export interface CircuitConditionDefinition {
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    readonly comparator?: ComparatorStringRead
    /**
     * Defaults to blank.
     */
    readonly first_signal?: SignalID
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    readonly second_signal?: SignalID
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    readonly constant?: int32
    /**
     * Whether the condition is currently fulfilled.
     */
    readonly fulfilled?: boolean
  }
  /**
   * Write form of {@link CircuitConditionDefinition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CircuitConditionDefinition.html Online documentation}
   */
  export interface CircuitConditionDefinitionWrite {
    /**
     * Specifies how the inputs should be compared. If not specified, defaults to `"<"`.
     */
    readonly comparator?: ComparatorString
    /**
     * Defaults to blank.
     */
    readonly first_signal?: SignalIDWrite
    /**
     * What to compare `first_signal` to. If not specified, `first_signal` will be compared to `constant`.
     */
    readonly second_signal?: SignalIDWrite
    /**
     * Constant to compare `first_signal` to. Has no effect when `second_signal` is set. When neither `second_signal` nor `constant` are specified, the effect is as though `constant` were specified with the value `0`.
     */
    readonly constant?: int32
    /**
     * Whether the condition is currently fulfilled.
     */
    readonly fulfilled?: boolean
  }
  /**
   * Constants used by the game that are not specific to certain prototypes. See {@linkplain https://github.com/wube/factorio-data/blob/master/core/prototypes/utility-constants.lua utility-constants.lua} for the values used by the base game.
   *
   * Note that this is actually implemented as a {@link LuaCustomTable}, not a regular table.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/UtilityConstants.html Online documentation}
   */
  export interface UtilityConstants {
    /**
     * Chart means map and minimap.
     */
    readonly chart: ChartUtilityConstants
    /**
     * The base game uses more entries here that are applied via the `ammo-category.lua` file.
     */
    readonly bonus_gui_ordering: BonusUtilityConstants
    readonly map_editor: EditorUtilityConstants
    readonly entity_button_background_color: Color
    readonly build_preview_tints: BuildPreviewTints
    readonly building_no_tint: Color
    /**
     * Tall entities will be tinted with this value when "Hide tall entities" mode is active.
     */
    readonly tall_entity_tint: Color
    /**
     * All trivial smoke will be tinted with this value when "Hide tall entities" mode is active.
     */
    readonly tall_entity_smoke_tint: Color
    readonly underground_belt_max_distance_tint: Color
    readonly underground_pipe_max_distance_tint: Color
    readonly ghost_shader_tint: GhostTintSet
    readonly ghost_shaderless_tint: GhostTintSet
    readonly ghost_shimmer_settings: GhostShimmerConfig
    readonly probability_product_count_tint: Color
    readonly ghost_product_count_tint: Color
    readonly zero_count_value_tint: Color
    readonly equipment_default_background_color: Color
    readonly equipment_default_background_border_color: Color
    readonly equipment_default_grabbed_background_color: Color
    readonly equipment_disabled_background_tint: Color
    readonly equipment_disabled_tint: Color
    readonly turret_range_visualization_color: Color
    readonly capsule_range_visualization_color: Color
    readonly agricultural_range_visualization_color: Color
    readonly artillery_range_visualization_color: Color
    readonly gui_remark_color: Color
    readonly gui_search_match_foreground_color: Color
    readonly gui_search_match_background_color: Color
    readonly default_player_force_color: Color
    readonly default_enemy_force_color: Color
    readonly default_other_force_color: Color
    readonly deconstruct_mark_tint: Color
    readonly rail_planner_count_button_color: Color
    readonly count_button_size: int32
    readonly logistic_gui_unselected_network_highlight_tint: Color
    readonly logistic_gui_selected_network_highlight_tint: Color
    readonly chart_search_highlight: Color
    readonly selected_chart_search_highlight: Color
    readonly max_logistic_filter_count: LogisticFilterIndex
    /**
     * Will be clamped to the range [1, 100].
     */
    readonly select_group_row_count: uint8
    /**
     * Will be clamped to the range [1, 100].
     */
    readonly select_slot_row_count: uint8
    /**
     * Will be clamped to the range [2, 100].
     */
    readonly logistic_slots_per_row: uint8
    /**
     * Will be clamped to the range [1, 100].
     */
    readonly crafting_queue_slots_per_row: uint8
    /**
     * Will be clamped to the range [2, 100].
     */
    readonly blueprint_big_slots_per_row: uint8
    /**
     * Will be clamped to the range [2, 100].
     */
    readonly blueprint_small_slots_per_row: uint8
    /**
     * Will be clamped to the range [1, 100].
     */
    readonly inventory_width: uint8
    /**
     * Will be clamped to the range [1, 100].
     */
    readonly module_inventory_width: uint8
    /**
     * Will be clamped to the range [1, 100].
     */
    readonly trash_inventory_width: uint8
    readonly max_terrain_building_size: uint8
    readonly small_area_size: float
    readonly medium_area_size: float
    readonly large_area_size: float
    readonly huge_area_size: float
    readonly huge_platform_animation_sound_area: float
    readonly small_blueprint_area_size: float
    readonly medium_blueprint_area_size: float
    readonly large_blueprint_area_size: float
    readonly enabled_recipe_slot_tint: Color
    readonly disabled_recipe_slot_tint: Color
    readonly disabled_recipe_slot_background_tint: Color
    readonly forced_enabled_recipe_slot_background_tint: Color
    readonly rail_segment_colors: Color[]
    /**
     * The table with `name = "default"` must exist and be the first member of the array.
     */
    readonly player_colors: PlayerColorData[]
    readonly server_command_console_chat_color: Color
    readonly script_command_console_chat_color: Color
    readonly default_alert_icon_scale: float
    readonly default_alert_icon_shift_by_type?: Record<string, Vector>
    readonly default_alert_icon_scale_by_type?: Record<string, float>
    /**
     * If not set, defaults to `true` when modded and `false` when vanilla.
     */
    readonly merge_bonus_gui_production_bonuses?: boolean
    readonly daytime_color_lookup: DaytimeColorLookupTable
    readonly frozen_color_lookup: ColorLookupTable
    readonly default_platform_surface_render_parameters: SurfaceRenderParameters
    readonly drop_item_radius: double
    readonly checkerboard_white: Color
    readonly checkerboard_black: Color
    readonly item_outline_color: Color
    readonly item_outline_radius: float
    readonly item_outline_inset: float
    readonly item_outline_sharpness: float
    readonly item_default_random_tint_strength: Color
    readonly spawner_evolution_factor_health_modifier: float
    /**
     * There must be one array item with a threshold of `0`.
     */
    readonly item_health_bar_colors: ItemHealthColorData[]
    readonly item_ammo_magazine_left_bar_color: Color
    readonly item_tool_durability_bar_color: Color
    readonly filter_outline_color: Color
    readonly icon_shadow_radius: float
    readonly icon_shadow_inset: float
    readonly icon_shadow_sharpness: float
    readonly icon_shadow_color: Color
    readonly clipboard_history_size: uint32
    readonly recipe_step_limit: uint32
    readonly manual_rail_building_reach_modifier: double
    readonly train_temporary_stop_wait_time: uint32
    readonly train_time_wait_condition_default: uint32
    readonly train_inactivity_wait_condition_default: uint32
    /**
     * The strings are entity types.
     */
    readonly default_trigger_target_mask_by_type?: Record<string, TriggerTargetMask>
    readonly unit_group_pathfind_resolution: int8
    readonly unit_group_max_pursue_distance: double
    readonly dynamic_recipe_overload_factor: double
    readonly minimum_recipe_overload_multiplier: uint32
    readonly maximum_recipe_overload_multiplier: uint32
    readonly entity_renderer_search_box_limits: EntityRendererSearchBoxLimits
    /**
     * Can be set to anything from range 0 to 255, but larger values will be clamped to 160. Setting it to larger values can have performance impact (growing geometrically).
     */
    readonly light_renderer_search_distance_limit: uint8
    readonly far_away_chunk_generation_radius: uint8
    readonly tree_leaf_distortion_strength_far: Vector
    readonly tree_leaf_distortion_distortion_far: Vector
    readonly tree_leaf_distortion_speed_far: Vector
    readonly tree_leaf_distortion_strength_near: Vector
    readonly tree_leaf_distortion_distortion_near: Vector
    readonly tree_leaf_distortion_speed_near: Vector
    readonly tree_shadow_roughness: float
    readonly tree_shadow_speed: float
    readonly missing_preview_sprite_location: string
    readonly main_menu_background_image_location: string
    /**
     * The strings represent the names of the simulations.
     */
    readonly main_menu_simulations?: Record<string, SimulationDefinition>
    readonly main_menu_background_vignette_intensity: float
    readonly main_menu_background_vignette_sharpness: float
    readonly feedback_screenshot_subfolder_name: string
    readonly feedback_screenshot_file_name: string
    readonly default_scorch_mark_color: Color
    readonly color_filters?: ColorFilterData[]
    readonly clear_cursor_volume_modifier: float
    readonly weapons_in_simulation_volume_modifier: float
    readonly explosions_in_simulation_volume_modifier: float
    readonly enemies_in_simulation_volume_modifier: float
    readonly low_energy_robot_estimate_multiplier: double
    readonly asteroid_spawning_offset: SimpleBoundingBox
    readonly asteroid_fading_range: float
    /**
     * Asteroid damage will be multiplied by this value when space platform speed is zero and will linearly increase until asteroid_spawning_with_random_orientation_max_speed is reached.
     */
    readonly asteroid_min_damage_modifier: float
    /**
     * In km per tick.
     */
    readonly asteroid_spawning_with_random_orientation_max_speed: double
    readonly asteroid_position_offset_to_speed_coefficient: double
    readonly asteroid_collector_navmesh_refresh_tick_interval: uint32
    readonly asteroid_collector_blockage_update_tile_distance: uint32
    readonly asteroid_collector_max_nurbs_control_point_separation: double
    readonly asteroid_collector_static_head_swing_strength_scale: float
    readonly asteroid_collector_static_head_swing_segment_count: uint32
    /**
     * Variables: `speed, thrust, weight, width, height`
     */
    readonly space_platform_acceleration_expression: MathExpression
    readonly space_platform_relative_speed_factor: double
    readonly space_platform_starfield_movement_vector: Vector
    readonly space_platform_max_size: SimpleBoundingBox
    /**
     * Determines how fast space platforms will send items in drop slots to the surface. Each item type has its own cooldown.
     */
    readonly space_platform_dump_cooldown: uint32
    /**
     * Delay after manual transfer until space platform sends items in drop slots to the surface. Overrides remaining space_platform_dump_cooldown in this instance.
     */
    readonly space_platform_manual_dump_cooldown: uint32
    /**
     * Space platform remembers relative speed range which asteroids use while it moves. When the range is larger than the specified deviation, the platform will start updating cached trajectories of all asteroid chunks over multiple ticks.
     */
    readonly space_platform_max_relative_speed_deviation_for_asteroid_chunks_update: float
    /**
     * How many asteroid chunks should be processed per tick, see {@link UtilityConstants#space_platform_max_relative_speed_deviation_for_asteroid_chunks_update space_platform_max_relative_speed_deviation_for_asteroid_chunks_update}.
     */
    readonly space_platform_asteroid_chunk_trajectory_updates_per_tick: uint32
    readonly default_item_weight: Weight
    /**
     * Used for "Rocket capacity" item tooltip and for comparing rocket silo lift weight in GUI to this value.
     */
    readonly default_rocket_lift_weight: Weight
    readonly factoriopedia_recycling_recipe_categories: LuaRecipeCategoryPrototype[]
    /**
     * The default value of {@link import("factorio:prototype").FluidBox#max_pipeline_extent FluidBox::max_pipeline_extent}.
     */
    readonly default_pipeline_extent: double
    /**
     * Must contain arrival and departure with {@link import("factorio:prototype").ProcessionPrototype#procession_style procession_style} containing 0.
     */
    readonly default_platform_procession_set: ProcessionSet
    /**
     * Must contain arrival and departure with {@link import("factorio:prototype").ProcessionPrototype#procession_style procession_style} containing 0.
     */
    readonly default_planet_procession_set: ProcessionSet
    /**
     * Radius of area where cargo pods won't land.
     */
    readonly landing_area_clear_zone_radius: float
    /**
     * Max radius where cargo pods will land.
     */
    readonly landing_area_max_radius: float
    readonly lightning_attractor_collection_range_color: Color
    readonly lightning_attractor_protection_range_color: Color
    readonly landing_squash_immunity: MapTick
    /**
     * Silently clamped to be between 1 tick and 5 minutes (`5 * 60 * 60` ticks).
     */
    readonly ejected_item_lifetime: MapTick
    /**
     * Silently clamped to be between 0 and 1/60.
     */
    readonly ejected_item_speed: double
    /**
     * Silently clamped to be between 0 and 0.99.
     */
    readonly ejected_item_direction_variation: double
    /**
     * Silently clamped to be between 0 and 1.
     */
    readonly ejected_item_friction: double
    readonly train_visualization: TrainVisualizationConstants
    /**
     * The strings can be entity types or custom strings.
     */
    readonly default_collision_masks: Record<string, CollisionMask>
    readonly show_chunk_components_collision_mask: CollisionMask
    readonly building_collision_mask: CollisionMask
    readonly water_collision_mask: TileCollisionMask
    readonly ghost_layer: CollisionLayerID
    readonly train_pushed_by_player_max_speed: double
    readonly train_pushed_by_player_max_acceleration: double
    readonly train_pushed_by_player_ignores_friction: boolean
    /**
     * Must be >= 1.
     */
    readonly tooltip_monitor_edge_border: int32
    /**
     * Must be >= 1.
     */
    readonly flying_text_ttl: int32
    readonly train_path_finding: TrainPathFinderConstants
    /**
     * Will be clamped to a positive number, starting at 0.
     */
    readonly freezing_temperature: double
    readonly train_on_elevated_rail_shadow_shift_multiplier: Vector
    /**
     * Must be >= 1.
     */
    readonly max_belt_stack_size: uint8
    /**
     * Must be >= 1.
     */
    readonly inserter_hand_stack_items_per_sprite: ItemCountType
    /**
     * Must be >= 1.
     */
    readonly inserter_hand_stack_max_sprites: ItemCountType
    readonly remote_view_LPF_min_cutoff_frequency: float
    readonly remote_view_LPF_max_cutoff_frequency: float
    readonly space_LPF_min_cutoff_frequency: float
    readonly space_LPF_max_cutoff_frequency: float
    /**
     * Silently clamped to be between 0 and 1.
     */
    readonly walking_sound_count_reduction_rate: float
    /**
     * Silently clamped to be between 0 and 1.
     */
    readonly moving_sound_count_reduction_rate: float
    readonly environment_sounds_transition_fade_in_ticks: uint32
    readonly sound_fade_ticks: uint32
    readonly starmap_orbit_default_color: Color
    readonly starmap_orbit_hovered_color: Color
    readonly starmap_orbit_clicked_color: Color
    readonly starmap_orbit_disabled_color: Color
    /**
     * The number of ticks to show a segmented unit's health bar after fully regenerating.
     */
    readonly time_to_show_full_health_bar: MapTick
    /**
     * Layer within `ground-natural` {@link import("factorio:prototype").TileRenderLayer tile render layer} group, before which terrain lightmap alpha channel is copied into water mask. Decals, which need to be masked by water should have their {@link import("factorio:prototype").DecorativePrototype#tile_layer DecorativePrototype::tile_layer} set to only slightly larger value than `capture_water_mask_at_layer`, to avoid risk of undefined behavior caused by rendering tiles into layers between `capture_water_mask_at_layer` and decal's `tile_layer`.
     */
    readonly capture_water_mask_at_layer: uint8
    readonly logistic_robots_use_busy_robots_queue: boolean
    readonly construction_robots_use_busy_robots_queue: boolean
    readonly quality_selector_dropdown_threshold: uint8
    /**
     * Cap for how many steps of quality the output of something (miner/crafter) may be higher than the input (resource/ingredients). Must be >= 1.
     */
    readonly maximum_quality_jump: uint8
  }
  export interface ChartUtilityConstants {
    readonly copper_wire_color: Color
    readonly electric_power_pole_color: Color
    readonly enabled_switch_color: Color
    readonly disabled_switch_color: Color
    readonly electric_line_width: float
    readonly electric_line_minimum_absolute_width: float
    readonly red_wire_color: Color
    readonly green_wire_color: Color
    readonly circuit_network_member_color: Color
    readonly turret_range_color: Color
    readonly artillery_range_color: Color
    readonly default_friendly_color: Color
    readonly default_enemy_color: Color
    readonly default_enemy_territory_color: Color
    readonly rail_color: Color
    readonly elevated_rail_color: Color
    readonly rail_ramp_color: Color
    readonly entity_ghost_color: Color
    readonly tile_ghost_color: Color
    readonly vehicle_outer_color: Color
    readonly vehicle_outer_color_selected: Color
    readonly vehicle_inner_color: Color
    readonly vehicle_wagon_connection_color: Color
    readonly resource_outline_selection_color: Color
    readonly chart_train_stop_text_color: Color
    readonly chart_train_stop_disabled_text_color: Color
    readonly chart_train_stop_full_text_color: Color
    readonly red_signal_color: Color
    readonly green_signal_color: Color
    readonly blue_signal_color: Color
    readonly yellow_signal_color: Color
    readonly chart_deconstruct_tint: Color
    readonly chart_deconstruct_active_color: Color
    /**
     * The strings are entity types.
     */
    readonly default_friendly_color_by_type?: Record<string, Color>
    /**
     * The strings are entity types.
     */
    readonly default_color_by_type?: Record<string, Color>
    readonly explosion_visualization_duration: MapTick
    readonly train_path_color: Color
    readonly train_preview_path_outline_color: Color
    readonly train_current_path_outline_color: Color
    readonly chart_logistic_robot_color: Color
    readonly chart_construction_robot_color: Color
    readonly chart_mobile_construction_robot_color: Color
    readonly chart_personal_construction_robot_color: Color
    readonly chart_delivery_to_me_logistic_robot_color: Color
    readonly zoom_threshold_to_draw_spider_path: double
    readonly chart_player_circle_size: float
    /**
     * Defaults to `1.0`.
     */
    readonly custom_tag_scale?: float
    /**
     * Defaults to `1.0`.
     */
    readonly custom_tag_max_scale?: float
    readonly custom_tag_selected_overlay_tint?: Color
    /**
     * Must be larger than 0. This number is multiplied by the crafting machine's {@link LuaEntityPrototype#radius radius} to get the final recipe icon scale for the chart.
     */
    readonly recipe_icon_scale: float
  }
  export interface BonusUtilityConstants {
    readonly artillery_range: string
    readonly worker_robots: string
    readonly character: string
    readonly follower_robots: string
    readonly research_speed: string
    readonly beacon_distribution: string
    readonly inserter: string
    readonly stack_inserter: string
    readonly bulk_inserter: string
    readonly turret_attack: string
    readonly mining_productivity: string
    readonly train_braking_force: string
  }
  export interface EditorUtilityConstants {
    readonly clone_editor_copy_source_color: Color
    readonly clone_editor_copy_destination_allowed_color: Color
    readonly clone_editor_copy_destination_not_allowed_color: Color
    readonly clone_editor_brush_source_color: Color
    readonly clone_editor_brush_destination_color: Color
    readonly clone_editor_brush_cursor_preview_tint: Color
    readonly clone_editor_brush_world_preview_tint: Color
    readonly script_editor_select_area_color: Color
    readonly script_editor_drag_area_color: Color
    readonly force_editor_select_area_color: Color
    readonly cliff_editor_remove_cliffs_color: Color
    readonly tile_editor_selection_preview_tint: Color
    readonly tile_editor_area_selection_color: Color
    readonly decorative_editor_selection_preview_tint: Color
    readonly tile_editor_selection_preview_radius: uint8
    readonly decorative_editor_selection_preview_radius: uint8
  }
  /**
   * Represents an object that can be {@link LuaBootstrap#register_on_object_destroyed registered} for the {@link OnObjectDestroyedEvent on_object_destroyed} event. Each target has an associated {@link defines.target_type} and some have a unique identifier.
   *
   * ## Union members
   * - {@link LuaEntity}: Target type {@link defines.target_type.entity entity}; `useful_id` {@link LuaEntity#unit_number LuaEntity::unit_number}
   * - {@link LuaEquipment}: Target type {@link defines.target_type.equipment equipment}
   * - {@link LuaEquipmentGrid}: Target type {@link defines.target_type.equipment_grid equipment_grid}; `useful_id` {@link LuaEquipmentGrid#unique_id LuaEquipmentGrid::unique_id}
   * - {@link LuaItem}: Target type {@link defines.target_type.item item}; `useful_id` {@link LuaItemCommon#item_number LuaItemCommon::item_number}
   * - {@link LuaLogisticCell}: Target type {@link defines.target_type.logistic_cell logistic_cell}
   * - {@link LuaLogisticNetwork}: Target type {@link defines.target_type.logistic_network logistic_network}; `useful_id` {@link LuaLogisticNetwork#network_id LuaLogisticNetwork::network_id}
   * - {@link LuaLogisticSection}: Target type {@link defines.target_type.logistic_section logistic_section}
   * - {@link LuaPermissionGroup}: Target type {@link defines.target_type.permission_group permission_group}; `useful_id` {@link LuaPermissionGroup#group_id LuaPermissionGroup::group_id}
   * - {@link LuaPlanet}: Target type {@link defines.target_type.planet planet}
   * - {@link LuaPlayer}: Target type {@link defines.target_type.player player}; `useful_id` {@link LuaPlayer#index LuaPlayer::index}
   * - {@link LuaRailPath}: Target type {@link defines.target_type.rail_path rail_path}
   * - {@link LuaRenderObject}: Target type {@link defines.target_type.render_object render_object}; `useful_id` {@link LuaRenderObject#id LuaRenderObject::id}
   * - {@link LuaSpacePlatform}: Target type {@link defines.target_type.space_platform space_platform}; `useful_id` {@link LuaSpacePlatform#index LuaSpacePlatform::index}
   * - {@link LuaSurface}: Target type {@link defines.target_type.surface surface}; `useful_id` {@link LuaSurface#index LuaSurface::index}
   * - {@link LuaTrain}: Target type {@link defines.target_type.train train}; `useful_id` {@link LuaTrain#id LuaTrain::id}
   * - {@link LuaCommandable}: Target type {@link defines.target_type.commandable commandable}; `useful_id` {@link LuaCommandable#unique_id LuaCommandable::unique_id}
   * - {@link LuaCustomChartTag}: Target type {@link defines.target_type.custom_chart_tag custom_chart_tag}; `useful_id` {@link LuaCustomChartTag#tag_number LuaCustomChartTag::tag_number}
   * - {@link LuaGuiElement}: Target type {@link defines.target_type.gui_element gui_element}; `useful_id` {@link LuaGuiElement#index LuaGuiElement::index}
   * - {@link LuaCargoHatch}: Target type {@link defines.target_type.cargo_hatch cargo_hatch}
   * - {@link LuaSchedule}: Target type {@link defines.target_type.schedule schedule}
   * - {@link LuaTerritory}: Target type {@link defines.target_type.territory territory}
   * - {@link LuaSegmentedUnit}: Target type {@link defines.target_type.segmented_unit segmented_unit}; `useful_id` {@link LuaSegmentedUnit#unit_number LuaSegmentedUnit::unit_number}
   * - {@link LuaElectricNetwork}: Target type {@link defines.target_type.electric_network electric_network}
   * - {@link LuaElectricSubNetwork}: Target type {@link defines.target_type.electric_sub_network electric_sub_network}; `useful_id` {@link LuaElectricSubNetwork#id LuaElectricSubNetwork::id}
   * - {@link LuaForce}: Target type {@link defines.target_type.force force}; `useful_id` {@link LuaForce#index LuaForce::index}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RegistrationTarget.html Online documentation}
   */
  export type RegistrationTarget =
    | LuaEntity
    | LuaEquipment
    | LuaEquipmentGrid
    | LuaItem
    | LuaLogisticCell
    | LuaLogisticNetwork
    | LuaLogisticSection
    | LuaPermissionGroup
    | LuaPlanet
    | LuaPlayer
    | LuaRailPath
    | LuaRenderObject
    | LuaSpacePlatform
    | LuaSurface
    | LuaTrain
    | LuaCommandable
    | LuaCustomChartTag
    | LuaGuiElement
    | LuaCargoHatch
    | LuaSchedule
    | LuaTerritory
    | LuaSegmentedUnit
    | LuaElectricNetwork
    | LuaElectricSubNetwork
    | LuaForce
  export interface BaseResearchTrigger {
    readonly type:
      | "craft-item"
      | "mine-entity"
      | "craft-fluid"
      | "send-item-to-orbit"
      | "capture-spawner"
      | "build-entity"
      | "create-space-platform"
      | "scripted"
  }
  /**
   * `"craft-item"` variant of {@link ResearchTrigger}.
   */
  export interface CraftItemResearchTrigger extends BaseResearchTrigger {
    readonly type: "craft-item"
    readonly item: ItemIDFilter
    readonly count: ItemCountType
  }
  /**
   * `"mine-entity"` variant of {@link ResearchTrigger}.
   */
  export interface MineEntityResearchTrigger extends BaseResearchTrigger {
    readonly type: "mine-entity"
    /**
     * The trigger is considered fulfilled if at least one of these entities is mined.
     */
    readonly entities: string[]
  }
  /**
   * `"craft-fluid"` variant of {@link ResearchTrigger}.
   */
  export interface CraftFluidResearchTrigger extends BaseResearchTrigger {
    readonly type: "craft-fluid"
    readonly fluid: string
    readonly amount: double
  }
  /**
   * `"capture-spawner"` variant of {@link ResearchTrigger}.
   */
  export interface CaptureSpawnerResearchTrigger extends BaseResearchTrigger {
    readonly type: "capture-spawner"
    readonly entity?: string
  }
  /**
   * `"build-entity"` variant of {@link ResearchTrigger}.
   */
  export interface BuildEntityResearchTrigger extends BaseResearchTrigger {
    readonly type: "build-entity"
    readonly entity: EntityIDFilter
  }
  /**
   * `"send-item-to-orbit"` variant of {@link ResearchTrigger}.
   */
  export interface SendItemToOrbitResearchTrigger extends BaseResearchTrigger {
    readonly type: "send-item-to-orbit"
    readonly item: ItemIDFilter
  }
  /**
   * `"scripted"` variant of {@link ResearchTrigger}.
   */
  export interface ScriptedResearchTrigger extends BaseResearchTrigger {
    readonly type: "scripted"
    readonly trigger_description: LocalisedString
  }
  /**
   * Variants of {@link ResearchTrigger} with no additional attributes.
   */
  export interface OtherResearchTrigger extends BaseResearchTrigger {
    readonly type: "create-space-platform"
  }
  /**
   * Other attributes may be specified depending on `type`:
   * - `"craft-item"`: {@link CraftItemResearchTrigger}
   * - `"mine-entity"`: {@link MineEntityResearchTrigger}
   * - `"craft-fluid"`: {@link CraftFluidResearchTrigger}
   * - `"capture-spawner"`: {@link CaptureSpawnerResearchTrigger}
   * - `"build-entity"`: {@link BuildEntityResearchTrigger}
   * - `"send-item-to-orbit"`: {@link SendItemToOrbitResearchTrigger}
   * - `"scripted"`: {@link ScriptedResearchTrigger}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ResearchTrigger.html Online documentation}
   */
  export type ResearchTrigger =
    | CraftItemResearchTrigger
    | MineEntityResearchTrigger
    | CraftFluidResearchTrigger
    | CaptureSpawnerResearchTrigger
    | BuildEntityResearchTrigger
    | SendItemToOrbitResearchTrigger
    | ScriptedResearchTrigger
    | OtherResearchTrigger
  /**
   * The name of a {@link import("factorio:prototype").ProcessionPrototype ProcessionPrototype}.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProcessionID.html Online documentation}
   */
  export type ProcessionID = string
  /**
   * @see DeciderCombinatorBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorBlueprintControlBehavior.html Online documentation}
   */
  export interface DeciderCombinatorBlueprintControlBehavior {
    readonly decider_conditions: DeciderCombinatorParameters
  }
  /**
   * Write form of {@link DeciderCombinatorBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DeciderCombinatorBlueprintControlBehavior.html Online documentation}
   */
  export interface DeciderCombinatorBlueprintControlBehaviorWrite {
    readonly decider_conditions: DeciderCombinatorParametersWrite
  }
  /**
   * @see RocketSiloBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RocketSiloBlueprintControlBehavior.html Online documentation}
   */
  export interface RocketSiloBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `logistic_inventory`.
     */
    readonly read_items_mode?: defines.control_behavior.rocket_silo.read_mode
    /**
     * Defaults to `false`.
     */
    readonly read_launched?: boolean
    readonly launched_signal?: SignalID
  }
  /**
   * Write form of {@link RocketSiloBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RocketSiloBlueprintControlBehavior.html Online documentation}
   */
  export interface RocketSiloBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `logistic_inventory`.
     */
    readonly read_items_mode?: defines.control_behavior.rocket_silo.read_mode
    /**
     * Defaults to `false`.
     */
    readonly read_launched?: boolean
    readonly launched_signal?: SignalIDWrite
  }
  /**
   * @see SpacePlatformHubBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpacePlatformHubBlueprintControlBehavior.html Online documentation}
   */
  export interface SpacePlatformHubBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly set_requests?: boolean
    /**
     * Defaults to `"all"`.
     */
    readonly request_from?: RequestFromLocation
    /**
     * Defaults to `true`.
     */
    readonly send_to_platform?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_moving_from?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_moving_to?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_speed?: boolean
    readonly speed_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly read_damage_taken?: boolean
    readonly damage_taken_signal?: SignalID
  }
  /**
   * Write form of {@link SpacePlatformHubBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpacePlatformHubBlueprintControlBehavior.html Online documentation}
   */
  export interface SpacePlatformHubBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly set_requests?: boolean
    /**
     * Defaults to `"all"`.
     */
    readonly request_from?: RequestFromLocation
    /**
     * Defaults to `true`.
     */
    readonly send_to_platform?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_moving_from?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_moving_to?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_speed?: boolean
    readonly speed_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly read_damage_taken?: boolean
    readonly damage_taken_signal?: SignalIDWrite
  }
  /**
   * @see RailSignalBaseBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RailSignalBaseBlueprintControlBehavior.html Online documentation}
   */
  export interface RailSignalBaseBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_close_signal: boolean
    readonly circuit_read_signal: boolean
    readonly red_output_signal?: SignalID
    readonly orange_output_signal?: SignalID
    readonly green_output_signal?: SignalID
    readonly blue_output_signal?: SignalID
    readonly circuit_condition: CircuitCondition
  }
  /**
   * Write form of {@link RailSignalBaseBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RailSignalBaseBlueprintControlBehavior.html Online documentation}
   */
  export interface RailSignalBaseBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_close_signal: boolean
    readonly circuit_read_signal: boolean
    readonly red_output_signal?: SignalIDWrite
    readonly orange_output_signal?: SignalIDWrite
    readonly green_output_signal?: SignalIDWrite
    readonly blue_output_signal?: SignalIDWrite
    readonly circuit_condition: CircuitConditionWrite
  }
  /**
   * @see FurnaceBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FurnaceBlueprintControlBehavior.html Online documentation}
   */
  export interface FurnaceBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `true`.
     */
    readonly include_in_crafting?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_recipe_finished?: boolean
    /**
     * Defaults to `false`
     */
    readonly read_ingredients?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_working?: boolean
    readonly recipe_finished_signal?: SignalID
    readonly working_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link FurnaceBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FurnaceBlueprintControlBehavior.html Online documentation}
   */
  export interface FurnaceBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `true`.
     */
    readonly include_in_crafting?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_recipe_finished?: boolean
    /**
     * Defaults to `false`
     */
    readonly read_ingredients?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_working?: boolean
    readonly recipe_finished_signal?: SignalIDWrite
    readonly working_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see ArithmeticCombinatorBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArithmeticCombinatorBlueprintControlBehavior.html Online documentation}
   */
  export interface ArithmeticCombinatorBlueprintControlBehavior {
    readonly arithmetic_conditions: ArithmeticCombinatorParameters
  }
  /**
   * Write form of {@link ArithmeticCombinatorBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArithmeticCombinatorBlueprintControlBehavior.html Online documentation}
   */
  export interface ArithmeticCombinatorBlueprintControlBehaviorWrite {
    readonly arithmetic_conditions: ArithmeticCombinatorParametersWrite
  }
  /**
   * @see CargoLandingPadBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CargoLandingPadBlueprintControlBehavior.html Online documentation}
   */
  export interface CargoLandingPadBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly set_requests?: boolean
  }
  /**
   * Write form of {@link CargoLandingPadBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/CargoLandingPadBlueprintControlBehavior.html Online documentation}
   */
  export interface CargoLandingPadBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly set_requests?: boolean
  }
  /**
   * @see LampBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LampBlueprintControlBehavior.html Online documentation}
   */
  export interface LampBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly use_colors?: boolean
    readonly red_signal?: SignalID
    readonly green_signal?: SignalID
    readonly blue_signal?: SignalID
    readonly rgb_signal?: SignalID
    /**
     * Defaults to `defines.control_behavior.lamp.color_mapping`.
     */
    readonly color_mode?: defines.control_behavior.lamp.color_mode
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link LampBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LampBlueprintControlBehavior.html Online documentation}
   */
  export interface LampBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly use_colors?: boolean
    readonly red_signal?: SignalIDWrite
    readonly green_signal?: SignalIDWrite
    readonly blue_signal?: SignalIDWrite
    readonly rgb_signal?: SignalIDWrite
    /**
     * Defaults to `defines.control_behavior.lamp.color_mapping`.
     */
    readonly color_mode?: defines.control_behavior.lamp.color_mode
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see ProxyContainerBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProxyContainerBlueprintControlBehavior.html Online documentation}
   */
  export interface ProxyContainerBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalID
  }
  /**
   * Write form of {@link ProxyContainerBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProxyContainerBlueprintControlBehavior.html Online documentation}
   */
  export interface ProxyContainerBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalIDWrite
  }
  /**
   * @see MiningDrillBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MiningDrillBlueprintControlBehavior.html Online documentation}
   */
  export interface MiningDrillBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_read_resources: boolean
    readonly circuit_resource_read_mode: defines.control_behavior.mining_drill.resource_read_mode
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link MiningDrillBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MiningDrillBlueprintControlBehavior.html Online documentation}
   */
  export interface MiningDrillBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_read_resources: boolean
    readonly circuit_resource_read_mode: defines.control_behavior.mining_drill.resource_read_mode
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see LoaderBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LoaderBlueprintControlBehavior.html Online documentation}
   */
  export interface LoaderBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_set_filters?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_read_transfers?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link LoaderBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LoaderBlueprintControlBehavior.html Online documentation}
   */
  export interface LoaderBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_set_filters?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_read_transfers?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see WallBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/WallBlueprintControlBehavior.html Online documentation}
   */
  export interface WallBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_open_gate: boolean
    readonly circuit_read_sensor: boolean
    readonly output_signal?: SignalID
    readonly circuit_condition: CircuitCondition
  }
  /**
   * Write form of {@link WallBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/WallBlueprintControlBehavior.html Online documentation}
   */
  export interface WallBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_open_gate: boolean
    readonly circuit_read_sensor: boolean
    readonly output_signal?: SignalIDWrite
    readonly circuit_condition: CircuitConditionWrite
  }
  /**
   * @see GenericOnOffBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GenericOnOffBlueprintControlBehavior.html Online documentation}
   */
  export interface GenericOnOffBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link GenericOnOffBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/GenericOnOffBlueprintControlBehavior.html Online documentation}
   */
  export interface GenericOnOffBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see ResearchConditionWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ResearchCondition.html Online documentation}
   */
  export interface ResearchCondition {
    readonly condition?: CircuitCondition
    /**
     * The technology to research when the condition passes.
     */
    readonly name?: string
    /**
     * The technology level to research (only applicable for infinite technologies) defaults to 0.
     */
    readonly count?: uint32
  }
  /**
   * Write form of {@link ResearchCondition}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ResearchCondition.html Online documentation}
   */
  export interface ResearchConditionWrite {
    readonly condition?: CircuitConditionWrite
    /**
     * The technology to research when the condition passes.
     */
    readonly name?: string
    /**
     * The technology level to research (only applicable for infinite technologies) defaults to 0.
     */
    readonly count?: uint32
  }
  /**
   * @see BoilerBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BoilerBlueprintControlBehavior.html Online documentation}
   */
  export interface BoilerBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link BoilerBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/BoilerBlueprintControlBehavior.html Online documentation}
   */
  export interface BoilerBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see ContainerBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ContainerBlueprintControlBehavior.html Online documentation}
   */
  export interface ContainerBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalID
  }
  /**
   * Write form of {@link ContainerBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ContainerBlueprintControlBehavior.html Online documentation}
   */
  export interface ContainerBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalIDWrite
  }
  /**
   * @see PumpBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PumpBlueprintControlBehavior.html Online documentation}
   */
  export interface PumpBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_filter?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link PumpBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PumpBlueprintControlBehavior.html Online documentation}
   */
  export interface PumpBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_filter?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see TrainStopBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrainStopBlueprintControlBehavior.html Online documentation}
   */
  export interface TrainStopBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly send_to_train?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_from_train?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_stopped_train?: boolean
    readonly train_stopped_signal: SignalID
    /**
     * Defaults to `false`.
     */
    readonly set_trains_limit?: boolean
    readonly trains_limit_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly read_trains_count?: boolean
    readonly trains_count_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly set_priority?: boolean
    readonly priority_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link TrainStopBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TrainStopBlueprintControlBehavior.html Online documentation}
   */
  export interface TrainStopBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly send_to_train?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_from_train?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_stopped_train?: boolean
    readonly train_stopped_signal: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly set_trains_limit?: boolean
    readonly trains_limit_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly read_trains_count?: boolean
    readonly trains_count_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly set_priority?: boolean
    readonly priority_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see LandMineBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LandMineBlueprintControlBehavior.html Online documentation}
   */
  export interface LandMineBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link LandMineBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LandMineBlueprintControlBehavior.html Online documentation}
   */
  export interface LandMineBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see ProgrammableSpeakerBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerBlueprintControlBehavior.html Online documentation}
   */
  export interface ProgrammableSpeakerBlueprintControlBehavior {
    readonly circuit_condition: CircuitCondition
    readonly circuit_parameters: ProgrammableSpeakerCircuitParameters
  }
  /**
   * Write form of {@link ProgrammableSpeakerBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ProgrammableSpeakerBlueprintControlBehavior.html Online documentation}
   */
  export interface ProgrammableSpeakerBlueprintControlBehaviorWrite {
    readonly circuit_condition: CircuitConditionWrite
    readonly circuit_parameters: ProgrammableSpeakerCircuitParameters
  }
  /**
   * @see HeatPipeBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/HeatPipeBlueprintControlBehavior.html Online documentation}
   */
  export interface HeatPipeBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_temperature?: boolean
    readonly temperature_signal: SignalID
  }
  /**
   * Write form of {@link HeatPipeBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/HeatPipeBlueprintControlBehavior.html Online documentation}
   */
  export interface HeatPipeBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_temperature?: boolean
    readonly temperature_signal: SignalIDWrite
  }
  /**
   * @see SplitterBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SplitterBlueprintControlBehavior.html Online documentation}
   */
  export interface SplitterBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_input_side?: boolean
    readonly input_left_condition?: CircuitCondition
    readonly input_right_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly set_output_side?: boolean
    readonly output_left_condition?: CircuitCondition
    readonly output_right_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly set_filter?: boolean
  }
  /**
   * Write form of {@link SplitterBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SplitterBlueprintControlBehavior.html Online documentation}
   */
  export interface SplitterBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_input_side?: boolean
    readonly input_left_condition?: CircuitConditionWrite
    readonly input_right_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly set_output_side?: boolean
    readonly output_left_condition?: CircuitConditionWrite
    readonly output_right_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly set_filter?: boolean
  }
  /**
   * @see TransportBeltBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TransportBeltBlueprintControlBehavior.html Online documentation}
   */
  export interface TransportBeltBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_read_hand_contents: boolean
    readonly circuit_contents_read_mode: defines.control_behavior.transport_belt.content_read_mode
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link TransportBeltBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TransportBeltBlueprintControlBehavior.html Online documentation}
   */
  export interface TransportBeltBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly circuit_read_hand_contents: boolean
    readonly circuit_contents_read_mode: defines.control_behavior.transport_belt.content_read_mode
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see LogisticContainerBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticContainerBlueprintControlBehavior.html Online documentation}
   */
  export interface LogisticContainerBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly set_requests?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_condition_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
  }
  /**
   * Write form of {@link LogisticContainerBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LogisticContainerBlueprintControlBehavior.html Online documentation}
   */
  export interface LogisticContainerBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `true`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_empty_slots?: boolean
    readonly empty_slots_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly set_requests?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_condition_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
  }
  /**
   * @see ReactorBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ReactorBlueprintControlBehavior.html Online documentation}
   */
  export interface ReactorBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_temperature?: boolean
    readonly temperature_signal?: SignalID
  }
  /**
   * Write form of {@link ReactorBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ReactorBlueprintControlBehavior.html Online documentation}
   */
  export interface ReactorBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_temperature?: boolean
    readonly temperature_signal?: SignalIDWrite
  }
  /**
   * @see ConstantCombinatorBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ConstantCombinatorBlueprintControlBehavior.html Online documentation}
   */
  export interface ConstantCombinatorBlueprintControlBehavior {
    readonly sections: LogisticSections
    /**
     * Defaults to `true`.
     */
    readonly is_on?: boolean
  }
  /**
   * Write form of {@link ConstantCombinatorBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ConstantCombinatorBlueprintControlBehavior.html Online documentation}
   */
  export interface ConstantCombinatorBlueprintControlBehaviorWrite {
    readonly sections: LogisticSectionsWrite
    /**
     * Defaults to `true`.
     */
    readonly is_on?: boolean
  }
  /**
   * @see ArtilleryTurretBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArtilleryTurretBlueprintControlBehavior.html Online documentation}
   */
  export interface ArtilleryTurretBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly read_ammo?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link ArtilleryTurretBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ArtilleryTurretBlueprintControlBehavior.html Online documentation}
   */
  export interface ArtilleryTurretBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly read_ammo?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see LabBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LabBlueprintControlBehavior.html Online documentation}
   */
  export interface LabBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly read_contents?: boolean
    readonly read_fuel?: boolean
    readonly read_research_cost?: boolean
    readonly set_research?: boolean
    readonly read_technology_level?: boolean
    readonly technology_level_signal: SignalID
    readonly conditions?: ResearchCondition[]
  }
  /**
   * Write form of {@link LabBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LabBlueprintControlBehavior.html Online documentation}
   */
  export interface LabBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    readonly read_contents?: boolean
    readonly read_fuel?: boolean
    readonly read_research_cost?: boolean
    readonly set_research?: boolean
    readonly read_technology_level?: boolean
    readonly technology_level_signal: SignalIDWrite
    readonly conditions?: readonly ResearchConditionWrite[]
  }
  /**
   * @see RadarBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RadarBlueprintControlBehavior.html Online documentation}
   */
  export interface RadarBlueprintControlBehavior {
    /**
     * Defaults to `defines.control_behavior.radar.mode.surface`.
     */
    readonly mode?: defines.control_behavior.radar.mode
    readonly universe_channel?: SignalID
  }
  /**
   * Write form of {@link RadarBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RadarBlueprintControlBehavior.html Online documentation}
   */
  export interface RadarBlueprintControlBehaviorWrite {
    /**
     * Defaults to `defines.control_behavior.radar.mode.surface`.
     */
    readonly mode?: defines.control_behavior.radar.mode
    readonly universe_channel?: SignalIDWrite
  }
  /**
   * @see AccumulatorBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AccumulatorBlueprintControlBehavior.html Online documentation}
   */
  export interface AccumulatorBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    readonly output_signal: SignalID
    /**
     * Defaults to `true`.
     */
    readonly read_charge?: boolean
  }
  /**
   * Write form of {@link AccumulatorBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AccumulatorBlueprintControlBehavior.html Online documentation}
   */
  export interface AccumulatorBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    readonly output_signal: SignalIDWrite
    /**
     * Defaults to `true`.
     */
    readonly read_charge?: boolean
  }
  /**
   * @see SingleFluidBoxBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SingleFluidBoxBlueprintControlBehavior.html Online documentation}
   */
  export interface SingleFluidBoxBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `send_contents`.
     */
    readonly circuit_mode_of_operation?: defines.control_behavior.single_fluid_box.exclusive_mode
    /**
     * Defaults to `false`.
     */
    readonly read_temperature?: boolean
    readonly temperature_signal: SignalID
  }
  /**
   * Write form of {@link SingleFluidBoxBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SingleFluidBoxBlueprintControlBehavior.html Online documentation}
   */
  export interface SingleFluidBoxBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `send_contents`.
     */
    readonly circuit_mode_of_operation?: defines.control_behavior.single_fluid_box.exclusive_mode
    /**
     * Defaults to `false`.
     */
    readonly read_temperature?: boolean
    readonly temperature_signal: SignalIDWrite
  }
  /**
   * @see TurretBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TurretBlueprintControlBehavior.html Online documentation}
   */
  export interface TurretBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_priority_list?: boolean
    /**
     * Defaults to `false`.
     */
    readonly set_ignore_unlisted_targets?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_ammo?: boolean
    readonly ignore_unlisted_targets_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link TurretBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TurretBlueprintControlBehavior.html Online documentation}
   */
  export interface TurretBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_priority_list?: boolean
    /**
     * Defaults to `false`.
     */
    readonly set_ignore_unlisted_targets?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_ammo?: boolean
    readonly ignore_unlisted_targets_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see AsteroidCollectorBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AsteroidCollectorBlueprintControlBehavior.html Online documentation}
   */
  export interface AsteroidCollectorBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_set_filters?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly include_hands?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link AsteroidCollectorBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AsteroidCollectorBlueprintControlBehavior.html Online documentation}
   */
  export interface AsteroidCollectorBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_set_filters?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly include_hands?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see InserterBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/InserterBlueprintControlBehavior.html Online documentation}
   */
  export interface InserterBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_set_filters?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_read_hand_contents?: boolean
    /**
     * Defaults to `pulse`.
     */
    readonly circuit_hand_read_mode?: defines.control_behavior.inserter.hand_read_mode
    /**
     * Defaults to `false`. Whether the inserter hand size is controlled by the circuit network.
     */
    readonly circuit_set_stack_size?: boolean
    readonly stack_control_input_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link InserterBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/InserterBlueprintControlBehavior.html Online documentation}
   */
  export interface InserterBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly circuit_set_filters?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_read_hand_contents?: boolean
    /**
     * Defaults to `pulse`.
     */
    readonly circuit_hand_read_mode?: defines.control_behavior.inserter.hand_read_mode
    /**
     * Defaults to `false`. Whether the inserter hand size is controlled by the circuit network.
     */
    readonly circuit_set_stack_size?: boolean
    readonly stack_control_input_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see DisplayPanelBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DisplayPanelBlueprintControlBehavior.html Online documentation}
   */
  export interface DisplayPanelBlueprintControlBehavior {
    readonly parameters?: DisplayPanelMessageDefinition[]
  }
  /**
   * Write form of {@link DisplayPanelBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DisplayPanelBlueprintControlBehavior.html Online documentation}
   */
  export interface DisplayPanelBlueprintControlBehaviorWrite {
    readonly parameters?: readonly DisplayPanelMessageDefinitionWrite[]
  }
  /**
   * @see RoboportBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RoboportBlueprintControlBehavior.html Online documentation}
   */
  export interface RoboportBlueprintControlBehavior {
    readonly output_networks?: CircuitNetworkSelection
    readonly read_items_mode?: boolean
    readonly read_robot_stats?: boolean
    readonly available_logistic_output_signal?: SignalID
    readonly total_logistic_output_signal?: SignalID
    readonly available_construction_output_signal?: SignalID
    readonly total_construction_output_signal?: SignalID
    readonly roboport_count_output_signal?: SignalID
  }
  /**
   * Write form of {@link RoboportBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RoboportBlueprintControlBehavior.html Online documentation}
   */
  export interface RoboportBlueprintControlBehaviorWrite {
    readonly output_networks?: CircuitNetworkSelection
    readonly read_items_mode?: boolean
    readonly read_robot_stats?: boolean
    readonly available_logistic_output_signal?: SignalIDWrite
    readonly total_logistic_output_signal?: SignalIDWrite
    readonly available_construction_output_signal?: SignalIDWrite
    readonly total_construction_output_signal?: SignalIDWrite
    readonly roboport_count_output_signal?: SignalIDWrite
  }
  /**
   * @see AssemblingMachineBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AssemblingMachineBlueprintControlBehavior.html Online documentation}
   */
  export interface AssemblingMachineBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_recipe?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `true`.
     */
    readonly include_in_crafting?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_recipe_finished?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_ingredients?: boolean
    /**
     * Defaults to `false`
     */
    readonly read_working?: boolean
    readonly recipe_finished_signal?: SignalID
    readonly working_signal?: SignalID
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
  }
  /**
   * Write form of {@link AssemblingMachineBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AssemblingMachineBlueprintControlBehavior.html Online documentation}
   */
  export interface AssemblingMachineBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly set_recipe?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `true`.
     */
    readonly include_in_crafting?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_fuel?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_recipe_finished?: boolean
    /**
     * Defaults to `false`.
     */
    readonly read_ingredients?: boolean
    /**
     * Defaults to `false`
     */
    readonly read_working?: boolean
    readonly recipe_finished_signal?: SignalIDWrite
    readonly working_signal?: SignalIDWrite
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
  }
  /**
   * @see AgriculturalTowerBlueprintControlBehaviorWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AgriculturalTowerBlueprintControlBehavior.html Online documentation}
   */
  export interface AgriculturalTowerBlueprintControlBehavior {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly enable_harvesting_condition?: boolean
    readonly harvesting_condition?: CircuitCondition
    /**
     * Defaults to `false`.
     */
    readonly enable_planting_condition?: boolean
    readonly planting_condition?: CircuitCondition
  }
  /**
   * Write form of {@link AgriculturalTowerBlueprintControlBehavior}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AgriculturalTowerBlueprintControlBehavior.html Online documentation}
   */
  export interface AgriculturalTowerBlueprintControlBehaviorWrite {
    readonly input_networks?: CircuitNetworkSelection
    readonly output_networks?: CircuitNetworkSelection
    /**
     * Defaults to `false`.
     */
    readonly read_contents?: boolean
    /**
     * Defaults to `false`.
     */
    readonly circuit_enabled?: boolean
    readonly circuit_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly connect_to_logistic_network?: boolean
    readonly logistic_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly enable_harvesting_condition?: boolean
    readonly harvesting_condition?: CircuitConditionWrite
    /**
     * Defaults to `false`.
     */
    readonly enable_planting_condition?: boolean
    readonly planting_condition?: CircuitConditionWrite
  }
  export interface ModSetting {
    /**
     * The value of the mod setting. The type depends on the kind of setting.
     */
    readonly value: int32 | double | boolean | string | Color | ColorArray
  }
  /**
   * A string that represents a math expression. The expression parser recognizes four basic token types (with their regex):
   *
   * - Whitespace: `[ \n\r\t]*`
   *
   * - Number: `(0x[0-9a-f]+|([0-9]+\.?[0-9]*|\.[0-9]+)(e-?[0-9]+)?)` (e.g. `3.2`, `100`, `.6`, `4.2e-5`, `0x2a5f`). Supports hexadecimal input and scientific notation for decimal numbers.
   *
   * - Operator: `+`, `-`, `*`, `/`, `^`, and `()` for brackets, which may be nested.
   *
   * - Identifier: The functions listed below and any variables listed where the expression is used.
   *
   * Identifiers are used to name functions and variables, which result in or represent numbers. The following functions are always available:
   *
   * - `abs(value)`: Returns absolute value of the given argument; i.e. if the argument is negative, it is inverted.
   *
   * - `log2(value)`: Returns a binary logarithm of the given value.
   *
   * - `sign(value)`: Returns `-1` for negative numbers, `0` for zero (regardless of sign), `1` for positive numbers
   *
   * - `max(value1, value2, ...)`: Returns the greater of the given values. Supports between 2 and 255 arguments.
   *
   * - `min(value1, value2, ...)`: Returns the smaller of the given values. Supports between 2 and 255 arguments.
   *
   * The property where the expression is used may provide variables. For example in {@link import("factorio:prototype").TechnologyUnit#count_formula TechnologyUnit::count_formula} `L` and `l` may be used for the technology level.
   *
   * The formula is executed following the {@linkplain https://en.wikipedia.org/wiki/Order_of_operations#Conventional_order BODMAS} order (also known as PEMDAS).
   * @example
   * "2500 * (L - 3)"
   * @example
   * "(4e5 * (abs(speed) + 10.5)) / weight"
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/MathExpression.html Online documentation}
   */
  export type MathExpression = string
  /**
   * A dictionary of string to the four basic Lua types: `string`, `boolean`, `number`, `table`.
   *
   * Note that the API returns tags as a simple table, meaning any modifications to it will not propagate back to the game. Thus, to modify a set of tags, the whole table needs to be written back to the respective property.
   *
   * Tables inside Tags that have numeric keys but are not sequences (e.g. `tags = {foo = {nil, "something"}}` or `tags = {bar = {[4] = "cat"}}`) will have their keys converted to strings when read back from the game (e.g. `{foo = {["2"] = "something"}}` or `{bar = {["4"] = "cat"}}`). Only sequences without gaps will have their keys maintained as numeric.
   * @example
   * {a = 1, b = true, c = "three", d = {e = "f"}}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Tags.html Online documentation}
   */
  export type Tags = Record<string, AnyBasic>
  /**
   * @see TileWrite
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Tile.html Online documentation}
   */
  export interface Tile {
    /**
     * The position of the tile.
     */
    readonly position: TilePosition
    /**
     * The prototype name of the tile.
     */
    readonly name: string
  }
  /**
   * Write form of {@link Tile}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Tile.html Online documentation}
   */
  export interface TileWrite {
    /**
     * The position of the tile.
     */
    readonly position: TilePosition | TilePositionArray
    /**
     * The prototype name of the tile.
     */
    readonly name: string
  }
  export interface SlotFilter {
    /**
     * Position of the corresponding filter slot.
     */
    readonly index: uint32
    /**
     * Name of the prototype to filter for.
     */
    readonly name: string
  }
  /**
   * A floating-point number. This is a single-precision floating point number. Whilst Lua only uses double-precision numbers, when a function takes a float, the game engine will immediately convert the double-precision number to single-precision.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/float.html Online documentation}
   */
  export type float = number
  /**
   * A double-precision floating-point number. This is the same data type as all Lua numbers use.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/double.html Online documentation}
   */
  export type double = number
  /**
   * 8-bit unsigned integer. Possible values are `0` to `255`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `uint8` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/uint8.html Online documentation}
   */
  export type uint8 = number
  /**
   * 8-bit signed integer. Possible values are `-128` to `127`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `int8` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/int8.html Online documentation}
   */
  export type int8 = number
  /**
   * 16-bit unsigned integer. Possible values are `0` to `65 535`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `uint16` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/uint16.html Online documentation}
   */
  export type uint16 = number
  /**
   * 16 bit signed integer. Possible values are `-32 768` to `32 767`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `int16` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/int16.html Online documentation}
   */
  export type int16 = number
  /**
   * 32-bit unsigned integer. Possible values are `0` to `4 294 967 295`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `uint` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/uint32.html Online documentation}
   */
  export type uint32 = number
  /**
   * 32-bit signed integer. Possible values are `-2 147 483 648` to `2 147 483 647`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `int` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/int32.html Online documentation}
   */
  export type int32 = number
  /**
   * 64-bit unsigned integer. Possible values are `0` to `18 446 744 073 709 551 615`.
   *
   * Since Lua 5.2 only uses doubles, any API that asks for `uint64` will floor the given double.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/uint64.html Online documentation}
   */
  export type uint64 = number
  /**
   * Nil is the type of the value `nil`, whose main property is to be different from any other value. It usually represents the absence of a useful value.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/nil.html Online documentation}
   */
  export type nil = undefined
  /**
   * Tables are enclosed in curly brackets, like this `{}`.
   *
   * Throughout the API docs, the terms "array" and "dictionary" are used. These are fundamentally just {@linkplain https://www.lua.org/pil/2.5.html Lua tables}, but have a limitation on which kind of table keys can be used. An array is a table that uses continuous integer keys starting at `1`, while a dictionary can use numeric or string keys in any order or combination.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/table.html Online documentation}
   */
  export type table = object
  /**
   * Any LuaObject listed on the {@linkplain https://lua-api.factorio.com/2.1.28/classes.html Classes} page.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaObject.html Online documentation}
   */
  export interface LuaObject {
    readonly object_name: string
  }
  /**
   * Any basic type (string, number, boolean) or table.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AnyBasic.html Online documentation}
   */
  export type AnyBasic = string | boolean | number | table
  /**
   * Any basic type (string, number, boolean), table, or LuaObject.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/Any.html Online documentation}
   */
  export type Any = string | boolean | number | table | LuaObject
  /**
   * All other MapGenSettings feed into named noise expressions, and therefore placement can be overridden by including the name of a property in this dictionary. The probability and richness functions for placing specific tiles, entities, and decoratives can be overridden by including an entry named `{tile|entity|decorative}:(prototype name):{probability|richness}`.
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/PropertyExpressionNames.html > Values either name a NamedNoiseExpression or can be literal numbers, stored as strings (e.g. `5`). All other controls can be overridden by a property expression names. Notable properties:}
   *
   * {@link https://lua-api.factorio.com/2.1.28/concepts/PropertyExpressionNames.html > Climate controls ('Moisture' and 'Terrain type' at the bottom of the Terrain tab in the map generator GUI) don't have their own dedicated structures in MapGenSettings. Instead, their values are stored as property expression overrides with long names:}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/PropertyExpressionNames.html Online documentation}
   */
  export type PropertyExpressionNames = Record<string, string>
  /**
   * Common attributes to all variants of {@link ModSettingPrototypeFilter}.
   */
  export interface BaseModSettingPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "type" | "mod" | "setting-type"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link ModSettingPrototypeFilter}.
   */
  export interface TypeModSettingPrototypeFilter extends BaseModSettingPrototypeFilter {
    readonly filter: "type"
    /**
     * The prototype type, or a list of acceptable types.
     */
    readonly type: string | string[]
  }
  /**
   * `"mod"` variant of {@link ModSettingPrototypeFilter}.
   */
  export interface ModModSettingPrototypeFilter extends BaseModSettingPrototypeFilter {
    readonly filter: "mod"
    /**
     * The mod name
     */
    readonly mod: string
  }
  /**
   * `"setting-type"` variant of {@link ModSettingPrototypeFilter}.
   */
  export interface SettingTypeModSettingPrototypeFilter extends BaseModSettingPrototypeFilter {
    readonly filter: "setting-type"
    /**
     * The setting scope type.
     */
    readonly type: "startup" | "runtime-global" | "runtime-per-user"
  }
  /**
   * Variants of {@link ModSettingPrototypeFilter} with no additional attributes.
   */
  export interface OtherModSettingPrototypeFilter extends BaseModSettingPrototypeFilter {
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter"
  }
  /**
   * Base attributes: {@link BaseModSettingPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeModSettingPrototypeFilter}
   * - `"mod"`: {@link ModModSettingPrototypeFilter}
   * - `"setting-type"`: {@link SettingTypeModSettingPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ModSettingPrototypeFilter.html Online documentation}
   */
  export type ModSettingPrototypeFilter =
    | TypeModSettingPrototypeFilter
    | ModModSettingPrototypeFilter
    | SettingTypeModSettingPrototypeFilter
    | OtherModSettingPrototypeFilter
  /**
   * Common attributes to all variants of {@link SpaceLocationPrototypeFilter}.
   */
  export interface BaseSpaceLocationPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "fly-condition" | "type" | "solar-power-in-space"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link SpaceLocationPrototypeFilter}.
   */
  export interface TypeSpaceLocationPrototypeFilter extends BaseSpaceLocationPrototypeFilter {
    readonly filter: "type"
    /**
     * The prototype type, or a list of acceptable types.
     */
    readonly type: string | string[]
  }
  /**
   * `"solar-power-in-space"` variant of {@link SpaceLocationPrototypeFilter}.
   */
  export interface SolarPowerInSpaceSpaceLocationPrototypeFilter extends BaseSpaceLocationPrototypeFilter {
    readonly filter: "solar-power-in-space"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface SolarPowerInSpaceSpaceLocationPrototypeFilterWrite extends BaseSpaceLocationPrototypeFilter {
    readonly filter: "solar-power-in-space"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * Variants of {@link SpaceLocationPrototypeFilter} with no additional attributes.
   */
  export interface OtherSpaceLocationPrototypeFilter extends BaseSpaceLocationPrototypeFilter {
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "fly-condition"
  }
  /**
   * Base attributes: {@link BaseSpaceLocationPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeSpaceLocationPrototypeFilter}
   * - `"solar-power-in-space"`: {@link SolarPowerInSpaceSpaceLocationPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpaceLocationPrototypeFilter.html Online documentation}
   */
  export type SpaceLocationPrototypeFilter =
    TypeSpaceLocationPrototypeFilter | SolarPowerInSpaceSpaceLocationPrototypeFilter | OtherSpaceLocationPrototypeFilter
  /**
   * Write form of {@link SpaceLocationPrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/SpaceLocationPrototypeFilter.html Online documentation}
   */
  export type SpaceLocationPrototypeFilterWrite =
    | TypeSpaceLocationPrototypeFilter
    | SolarPowerInSpaceSpaceLocationPrototypeFilterWrite
    | OtherSpaceLocationPrototypeFilter
  /**
   * Common attributes to all variants of {@link DecorativePrototypeFilter}.
   */
  export interface BaseDecorativePrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "decal" | "autoplace" | "collision-mask"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"collision-mask"` variant of {@link DecorativePrototypeFilter}.
   */
  export interface CollisionMaskDecorativePrototypeFilter extends BaseDecorativePrototypeFilter {
    readonly filter: "collision-mask"
    /**
     * Name of one {@link LuaCollisionLayerPrototype layer} or a full collision mask.
     */
    readonly mask: CollisionLayerID | CollisionMask
    /**
     * How to filter.
     */
    readonly mask_mode: "collides" | "layers-equals" | "contains-any" | "contains-all"
  }
  /**
   * Variants of {@link DecorativePrototypeFilter} with no additional attributes.
   */
  export interface OtherDecorativePrototypeFilter extends BaseDecorativePrototypeFilter {
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "decal" | "autoplace"
  }
  /**
   * Base attributes: {@link BaseDecorativePrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"collision-mask"`: {@link CollisionMaskDecorativePrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/DecorativePrototypeFilter.html Online documentation}
   */
  export type DecorativePrototypeFilter = CollisionMaskDecorativePrototypeFilter | OtherDecorativePrototypeFilter
  /**
   * Common attributes to all variants of {@link TilePrototypeFilter}.
   */
  export interface BaseTilePrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "minable"
      | "autoplace"
      | "blueprintable"
      | "item-to-place"
      | "collision-mask"
      | "walking-speed-modifier"
      | "vehicle-friction-modifier"
      | "decorative-removal-probability"
      | "absorptions-per-second"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"collision-mask"` variant of {@link TilePrototypeFilter}.
   */
  export interface CollisionMaskTilePrototypeFilter extends BaseTilePrototypeFilter {
    readonly filter: "collision-mask"
    /**
     * Name of one {@link LuaCollisionLayerPrototype layer} or a full collision mask.
     */
    readonly mask: CollisionLayerID | CollisionMask
    /**
     * How to filter.
     */
    readonly mask_mode: "collides" | "layers-equals" | "contains-any" | "contains-all"
  }
  /**
   * `"walking-speed-modifier"` variant of {@link TilePrototypeFilter}.
   */
  export interface WalkingSpeedModifierTilePrototypeFilter extends BaseTilePrototypeFilter {
    readonly filter: "walking-speed-modifier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface WalkingSpeedModifierTilePrototypeFilterWrite extends BaseTilePrototypeFilter {
    readonly filter: "walking-speed-modifier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"vehicle-friction-modifier"` variant of {@link TilePrototypeFilter}.
   */
  export interface VehicleFrictionModifierTilePrototypeFilter extends BaseTilePrototypeFilter {
    readonly filter: "vehicle-friction-modifier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface VehicleFrictionModifierTilePrototypeFilterWrite extends BaseTilePrototypeFilter {
    readonly filter: "vehicle-friction-modifier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"decorative-removal-probability"` variant of {@link TilePrototypeFilter}.
   */
  export interface DecorativeRemovalProbabilityTilePrototypeFilter extends BaseTilePrototypeFilter {
    readonly filter: "decorative-removal-probability"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface DecorativeRemovalProbabilityTilePrototypeFilterWrite extends BaseTilePrototypeFilter {
    readonly filter: "decorative-removal-probability"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * `"absorptions-per-second"` variant of {@link TilePrototypeFilter}.
   */
  export interface AbsorptionsPerSecondTilePrototypeFilter extends BaseTilePrototypeFilter {
    readonly filter: "absorptions-per-second"
    /**
     * The name of a pollutant type to check.
     */
    readonly pollutant: string
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface AbsorptionsPerSecondTilePrototypeFilterWrite extends BaseTilePrototypeFilter {
    readonly filter: "absorptions-per-second"
    /**
     * The name of a pollutant type to check.
     */
    readonly pollutant: string
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * Variants of {@link TilePrototypeFilter} with no additional attributes.
   */
  export interface OtherTilePrototypeFilter extends BaseTilePrototypeFilter {
    readonly filter:
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "minable"
      | "autoplace"
      | "blueprintable"
      | "item-to-place"
  }
  /**
   * Base attributes: {@link BaseTilePrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"collision-mask"`: {@link CollisionMaskTilePrototypeFilter}
   * - `"walking-speed-modifier"`: {@link WalkingSpeedModifierTilePrototypeFilter}
   * - `"vehicle-friction-modifier"`: {@link VehicleFrictionModifierTilePrototypeFilter}
   * - `"decorative-removal-probability"`: {@link DecorativeRemovalProbabilityTilePrototypeFilter}
   * - `"absorptions-per-second"`: {@link AbsorptionsPerSecondTilePrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TilePrototypeFilter.html Online documentation}
   */
  export type TilePrototypeFilter =
    | CollisionMaskTilePrototypeFilter
    | WalkingSpeedModifierTilePrototypeFilter
    | VehicleFrictionModifierTilePrototypeFilter
    | DecorativeRemovalProbabilityTilePrototypeFilter
    | AbsorptionsPerSecondTilePrototypeFilter
    | OtherTilePrototypeFilter
  /**
   * Write form of {@link TilePrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TilePrototypeFilter.html Online documentation}
   */
  export type TilePrototypeFilterWrite =
    | CollisionMaskTilePrototypeFilter
    | WalkingSpeedModifierTilePrototypeFilterWrite
    | VehicleFrictionModifierTilePrototypeFilterWrite
    | DecorativeRemovalProbabilityTilePrototypeFilterWrite
    | AbsorptionsPerSecondTilePrototypeFilterWrite
    | OtherTilePrototypeFilter
  export interface AsteroidChunkPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "minable"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * Common attributes to all variants of {@link ItemPrototypeFilter}.
   */
  export interface BaseItemPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "tool"
      | "mergeable"
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "item-with-inventory"
      | "selection-tool"
      | "item-with-label"
      | "has-rocket-launch-products"
      | "fuel"
      | "used-by-labs"
      | "place-result"
      | "burnt-result"
      | "place-as-tile"
      | "placed-as-equipment-result"
      | "plant-result"
      | "spoil-result"
      | "name"
      | "type"
      | "flag"
      | "subgroup"
      | "fuel-category"
      | "stack-size"
      | "fuel-value"
      | "fuel-acceleration-multiplier"
      | "fuel-top-speed-multiplier"
      | "fuel-emissions-multiplier"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"place-result"` variant of {@link ItemPrototypeFilter}.
   */
  export interface PlaceResultItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "place-result"
    /**
     * Filters for the place result.
     */
    readonly elem_filters?: EntityPrototypeFilter[]
  }
  export interface PlaceResultItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "place-result"
    /**
     * Filters for the place result.
     */
    readonly elem_filters?: readonly EntityPrototypeFilterWrite[]
  }
  /**
   * `"burnt-result"` variant of {@link ItemPrototypeFilter}.
   */
  export interface BurntResultItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "burnt-result"
    /**
     * Filters for the burnt result.
     */
    readonly elem_filters?: ItemPrototypeFilter[]
  }
  export interface BurntResultItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "burnt-result"
    /**
     * Filters for the burnt result.
     */
    readonly elem_filters?: readonly ItemPrototypeFilterWrite[]
  }
  /**
   * `"place-as-tile"` variant of {@link ItemPrototypeFilter}.
   */
  export interface PlaceAsTileItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "place-as-tile"
    /**
     * Filters for the placed tile.
     */
    readonly elem_filters?: TilePrototypeFilter[]
  }
  export interface PlaceAsTileItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "place-as-tile"
    /**
     * Filters for the placed tile.
     */
    readonly elem_filters?: readonly TilePrototypeFilterWrite[]
  }
  /**
   * `"placed-as-equipment-result"` variant of {@link ItemPrototypeFilter}.
   */
  export interface PlacedAsEquipmentResultItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "placed-as-equipment-result"
    /**
     * Filters for the placed equipment.
     */
    readonly elem_filters?: EquipmentPrototypeFilter[]
  }
  /**
   * `"plant-result"` variant of {@link ItemPrototypeFilter}.
   */
  export interface PlantResultItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "plant-result"
    /**
     * Filters for the plant result.
     */
    readonly elem_filters?: EntityPrototypeFilter[]
  }
  export interface PlantResultItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "plant-result"
    /**
     * Filters for the plant result.
     */
    readonly elem_filters?: readonly EntityPrototypeFilterWrite[]
  }
  /**
   * `"spoil-result"` variant of {@link ItemPrototypeFilter}.
   */
  export interface SpoilResultItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "spoil-result"
    /**
     * Filters for the spoil result.
     */
    readonly elem_filters?: ItemPrototypeFilter[]
  }
  export interface SpoilResultItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "spoil-result"
    /**
     * Filters for the spoil result.
     */
    readonly elem_filters?: readonly ItemPrototypeFilterWrite[]
  }
  /**
   * `"name"` variant of {@link ItemPrototypeFilter}.
   *
   * For use within nested filters such as the `has-product-item` filter of array[{@link RecipePrototypeFilter}].
   *
   * To get a specific prototype by name, see {@link LuaPrototypes#item LuaPrototypes::item}.
   */
  export interface NameItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "name"
    /**
     * The prototype name, or list of acceptable names.
     */
    readonly name: string | string[]
  }
  /**
   * `"type"` variant of {@link ItemPrototypeFilter}.
   *
   * Usage example:
   *
   * ```
   * prototypes.get_item_filtered({{filter = "type", type = "armor"}})
   * ```
   */
  export interface TypeItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "type"
    /**
     * The prototype type, or a list of acceptable types.
     */
    readonly type: string | string[]
  }
  /**
   * `"flag"` variant of {@link ItemPrototypeFilter}.
   */
  export interface FlagItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "flag"
    readonly flag: ItemPrototypeFlag
  }
  /**
   * `"subgroup"` variant of {@link ItemPrototypeFilter}.
   */
  export interface SubgroupItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "subgroup"
    /**
     * A {@link LuaItemSubGroup} name
     */
    readonly subgroup: string
  }
  /**
   * `"fuel-category"` variant of {@link ItemPrototypeFilter}.
   */
  export interface FuelCategoryItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly "filter": "fuel-category"
    /**
     * A {@link LuaFuelCategoryPrototype} name
     */
    readonly "fuel-category": string
  }
  /**
   * `"stack-size"` variant of {@link ItemPrototypeFilter}.
   *
   * Usage example:
   *
   * ```
   * prototypes.get_item_filtered({{filter = "stack-size", comparison = ">", value = 20}, {filter = "stack-size", comparison = "<", value = 100, mode = "and"}})
   * ```
   */
  export interface StackSizeItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "stack-size"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  export interface StackSizeItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "stack-size"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  /**
   * `"fuel-value"` variant of {@link ItemPrototypeFilter}.
   */
  export interface FuelValueItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "fuel-value"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface FuelValueItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "fuel-value"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"fuel-acceleration-multiplier"` variant of {@link ItemPrototypeFilter}.
   */
  export interface FuelAccelerationMultiplierItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "fuel-acceleration-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface FuelAccelerationMultiplierItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "fuel-acceleration-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"fuel-top-speed-multiplier"` variant of {@link ItemPrototypeFilter}.
   */
  export interface FuelTopSpeedMultiplierItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "fuel-top-speed-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface FuelTopSpeedMultiplierItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "fuel-top-speed-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"fuel-emissions-multiplier"` variant of {@link ItemPrototypeFilter}.
   */
  export interface FuelEmissionsMultiplierItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter: "fuel-emissions-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface FuelEmissionsMultiplierItemPrototypeFilterWrite extends BaseItemPrototypeFilter {
    readonly filter: "fuel-emissions-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * Variants of {@link ItemPrototypeFilter} with no additional attributes.
   */
  export interface OtherItemPrototypeFilter extends BaseItemPrototypeFilter {
    readonly filter:
      | "tool"
      | "mergeable"
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "item-with-inventory"
      | "selection-tool"
      | "item-with-label"
      | "has-rocket-launch-products"
      | "fuel"
      | "used-by-labs"
  }
  /**
   * Base attributes: {@link BaseItemPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"place-result"`: {@link PlaceResultItemPrototypeFilter}
   * - `"burnt-result"`: {@link BurntResultItemPrototypeFilter}
   * - `"place-as-tile"`: {@link PlaceAsTileItemPrototypeFilter}
   * - `"placed-as-equipment-result"`: {@link PlacedAsEquipmentResultItemPrototypeFilter}
   * - `"plant-result"`: {@link PlantResultItemPrototypeFilter}
   * - `"spoil-result"`: {@link SpoilResultItemPrototypeFilter}
   * - `"name"`: {@link NameItemPrototypeFilter}
   * - `"type"`: {@link TypeItemPrototypeFilter}
   * - `"flag"`: {@link FlagItemPrototypeFilter}
   * - `"subgroup"`: {@link SubgroupItemPrototypeFilter}
   * - `"fuel-category"`: {@link FuelCategoryItemPrototypeFilter}
   * - `"stack-size"`: {@link StackSizeItemPrototypeFilter}
   * - `"fuel-value"`: {@link FuelValueItemPrototypeFilter}
   * - `"fuel-acceleration-multiplier"`: {@link FuelAccelerationMultiplierItemPrototypeFilter}
   * - `"fuel-top-speed-multiplier"`: {@link FuelTopSpeedMultiplierItemPrototypeFilter}
   * - `"fuel-emissions-multiplier"`: {@link FuelEmissionsMultiplierItemPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemPrototypeFilter.html Online documentation}
   */
  export type ItemPrototypeFilter =
    | PlaceResultItemPrototypeFilter
    | BurntResultItemPrototypeFilter
    | PlaceAsTileItemPrototypeFilter
    | PlacedAsEquipmentResultItemPrototypeFilter
    | PlantResultItemPrototypeFilter
    | SpoilResultItemPrototypeFilter
    | NameItemPrototypeFilter
    | TypeItemPrototypeFilter
    | FlagItemPrototypeFilter
    | SubgroupItemPrototypeFilter
    | FuelCategoryItemPrototypeFilter
    | StackSizeItemPrototypeFilter
    | FuelValueItemPrototypeFilter
    | FuelAccelerationMultiplierItemPrototypeFilter
    | FuelTopSpeedMultiplierItemPrototypeFilter
    | FuelEmissionsMultiplierItemPrototypeFilter
    | OtherItemPrototypeFilter
  /**
   * Write form of {@link ItemPrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/ItemPrototypeFilter.html Online documentation}
   */
  export type ItemPrototypeFilterWrite =
    | PlaceResultItemPrototypeFilterWrite
    | BurntResultItemPrototypeFilterWrite
    | PlaceAsTileItemPrototypeFilterWrite
    | PlacedAsEquipmentResultItemPrototypeFilter
    | PlantResultItemPrototypeFilterWrite
    | SpoilResultItemPrototypeFilterWrite
    | NameItemPrototypeFilter
    | TypeItemPrototypeFilter
    | FlagItemPrototypeFilter
    | SubgroupItemPrototypeFilter
    | FuelCategoryItemPrototypeFilter
    | StackSizeItemPrototypeFilterWrite
    | FuelValueItemPrototypeFilterWrite
    | FuelAccelerationMultiplierItemPrototypeFilterWrite
    | FuelTopSpeedMultiplierItemPrototypeFilterWrite
    | FuelEmissionsMultiplierItemPrototypeFilterWrite
    | OtherItemPrototypeFilter
  /**
   * Common attributes to all variants of {@link TechnologyPrototypeFilter}.
   */
  export interface BaseTechnologyPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "enabled"
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "upgrade"
      | "visible-when-disabled"
      | "has-effects"
      | "has-prerequisites"
      | "research-unit-ingredient"
      | "unlocks-recipe"
      | "level"
      | "max-level"
      | "time"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"research-unit-ingredient"` variant of {@link TechnologyPrototypeFilter}.
   */
  export interface ResearchUnitIngredientTechnologyPrototypeFilter extends BaseTechnologyPrototypeFilter {
    readonly filter: "research-unit-ingredient"
    /**
     * The research ingredient to check.
     */
    readonly ingredient: string
  }
  /**
   * `"unlocks-recipe"` variant of {@link TechnologyPrototypeFilter}.
   */
  export interface UnlocksRecipeTechnologyPrototypeFilter extends BaseTechnologyPrototypeFilter {
    readonly filter: "unlocks-recipe"
    /**
     * The recipe to check.
     */
    readonly recipe: string
  }
  /**
   * `"level"` variant of {@link TechnologyPrototypeFilter}.
   */
  export interface LevelTechnologyPrototypeFilter extends BaseTechnologyPrototypeFilter {
    readonly filter: "level"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  export interface LevelTechnologyPrototypeFilterWrite extends BaseTechnologyPrototypeFilter {
    readonly filter: "level"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  /**
   * `"max-level"` variant of {@link TechnologyPrototypeFilter}.
   */
  export interface MaxLevelTechnologyPrototypeFilter extends BaseTechnologyPrototypeFilter {
    readonly filter: "max-level"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  export interface MaxLevelTechnologyPrototypeFilterWrite extends BaseTechnologyPrototypeFilter {
    readonly filter: "max-level"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  /**
   * `"time"` variant of {@link TechnologyPrototypeFilter}.
   */
  export interface TimeTechnologyPrototypeFilter extends BaseTechnologyPrototypeFilter {
    readonly filter: "time"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  export interface TimeTechnologyPrototypeFilterWrite extends BaseTechnologyPrototypeFilter {
    readonly filter: "time"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  /**
   * Variants of {@link TechnologyPrototypeFilter} with no additional attributes.
   */
  export interface OtherTechnologyPrototypeFilter extends BaseTechnologyPrototypeFilter {
    readonly filter:
      | "enabled"
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "upgrade"
      | "visible-when-disabled"
      | "has-effects"
      | "has-prerequisites"
  }
  /**
   * Base attributes: {@link BaseTechnologyPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"research-unit-ingredient"`: {@link ResearchUnitIngredientTechnologyPrototypeFilter}
   * - `"unlocks-recipe"`: {@link UnlocksRecipeTechnologyPrototypeFilter}
   * - `"level"`: {@link LevelTechnologyPrototypeFilter}
   * - `"max-level"`: {@link MaxLevelTechnologyPrototypeFilter}
   * - `"time"`: {@link TimeTechnologyPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TechnologyPrototypeFilter.html Online documentation}
   */
  export type TechnologyPrototypeFilter =
    | ResearchUnitIngredientTechnologyPrototypeFilter
    | UnlocksRecipeTechnologyPrototypeFilter
    | LevelTechnologyPrototypeFilter
    | MaxLevelTechnologyPrototypeFilter
    | TimeTechnologyPrototypeFilter
    | OtherTechnologyPrototypeFilter
  /**
   * Write form of {@link TechnologyPrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/TechnologyPrototypeFilter.html Online documentation}
   */
  export type TechnologyPrototypeFilterWrite =
    | ResearchUnitIngredientTechnologyPrototypeFilter
    | UnlocksRecipeTechnologyPrototypeFilter
    | LevelTechnologyPrototypeFilterWrite
    | MaxLevelTechnologyPrototypeFilterWrite
    | TimeTechnologyPrototypeFilterWrite
    | OtherTechnologyPrototypeFilter
  /**
   * Common attributes to all variants of {@link RecipePrototypeFilter}.
   */
  export interface BaseRecipePrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "enabled"
      | "hidden"
      | "hidden-from-flow-stats"
      | "hidden-from-player-crafting"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "allow-as-intermediate"
      | "allow-intermediates"
      | "allow-decomposition"
      | "always-show-made-in"
      | "has-ingredients"
      | "has-products"
      | "has-ingredient-item"
      | "has-ingredient-fluid"
      | "has-product-item"
      | "has-product-fluid"
      | "subgroup"
      | "category"
      | "energy"
      | "emissions-multiplier"
      | "request-paste-multiplier"
      | "overload-multiplier"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"has-ingredient-item"` variant of {@link RecipePrototypeFilter}.
   */
  export interface HasIngredientItemRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "has-ingredient-item"
    /**
     * Matches if at least 1 ingredient is an item that matches these filters.
     */
    readonly elem_filters?: ItemPrototypeFilter[]
  }
  export interface HasIngredientItemRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "has-ingredient-item"
    /**
     * Matches if at least 1 ingredient is an item that matches these filters.
     */
    readonly elem_filters?: readonly ItemPrototypeFilterWrite[]
  }
  /**
   * `"has-ingredient-fluid"` variant of {@link RecipePrototypeFilter}.
   *
   * ```
   * -- selects recipes that consume sulfuric acid
   * {{filter = "has-ingredient-fluid", elem_filters = {{filter = "name", name = "sulfuric-acid"}}}}
   * ```
   */
  export interface HasIngredientFluidRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "has-ingredient-fluid"
    /**
     * Matches if at least 1 ingredient is a fluid that matches these filters.
     */
    readonly elem_filters?: FluidPrototypeFilter[]
  }
  export interface HasIngredientFluidRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "has-ingredient-fluid"
    /**
     * Matches if at least 1 ingredient is a fluid that matches these filters.
     */
    readonly elem_filters?: readonly FluidPrototypeFilterWrite[]
  }
  /**
   * `"has-product-item"` variant of {@link RecipePrototypeFilter}.
   *
   * Usage example:
   *
   * ```
   * -- selects recipes that produce an item
   * {{filter = "has-product-item"}}
   * -- selects recipes that produce iron plates
   * {{filter = "has-product-item", elem_filters = {{filter = "name", name = "iron-plate"}}}}
   * -- selects recipes that produce items that place furnaces
   * {{filter = "has-product-item", elem_filters = {{filter = "place-result", elem_filters = {{filter = "type", type = "furnace"}}}}}}
   * ```
   */
  export interface HasProductItemRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "has-product-item"
    /**
     * Matches if at least 1 product is an item that matches these filters.
     */
    readonly elem_filters?: ItemPrototypeFilter[]
  }
  export interface HasProductItemRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "has-product-item"
    /**
     * Matches if at least 1 product is an item that matches these filters.
     */
    readonly elem_filters?: readonly ItemPrototypeFilterWrite[]
  }
  /**
   * `"has-product-fluid"` variant of {@link RecipePrototypeFilter}.
   */
  export interface HasProductFluidRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "has-product-fluid"
    /**
     * Matches if at least 1 product is a fluid that matches
     */
    readonly elem_filters?: FluidPrototypeFilter[]
  }
  export interface HasProductFluidRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "has-product-fluid"
    /**
     * Matches if at least 1 product is a fluid that matches
     */
    readonly elem_filters?: readonly FluidPrototypeFilterWrite[]
  }
  /**
   * `"subgroup"` variant of {@link RecipePrototypeFilter}.
   */
  export interface SubgroupRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "subgroup"
    /**
     * A {@link LuaItemSubGroup} name
     */
    readonly subgroup: string
  }
  /**
   * `"category"` variant of {@link RecipePrototypeFilter}.
   */
  export interface CategoryRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "category"
    /**
     * A {@link LuaRecipeCategoryPrototype} name
     */
    readonly category: string
  }
  /**
   * `"energy"` variant of {@link RecipePrototypeFilter}.
   */
  export interface EnergyRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "energy"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface EnergyRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "energy"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"emissions-multiplier"` variant of {@link RecipePrototypeFilter}.
   */
  export interface EmissionsMultiplierRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "emissions-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface EmissionsMultiplierRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "emissions-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"request-paste-multiplier"` variant of {@link RecipePrototypeFilter}.
   */
  export interface RequestPasteMultiplierRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "request-paste-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  export interface RequestPasteMultiplierRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "request-paste-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  /**
   * `"overload-multiplier"` variant of {@link RecipePrototypeFilter}.
   */
  export interface OverloadMultiplierRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter: "overload-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  export interface OverloadMultiplierRecipePrototypeFilterWrite extends BaseRecipePrototypeFilter {
    readonly filter: "overload-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint32
  }
  /**
   * Variants of {@link RecipePrototypeFilter} with no additional attributes.
   */
  export interface OtherRecipePrototypeFilter extends BaseRecipePrototypeFilter {
    readonly filter:
      | "enabled"
      | "hidden"
      | "hidden-from-flow-stats"
      | "hidden-from-player-crafting"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "allow-as-intermediate"
      | "allow-intermediates"
      | "allow-decomposition"
      | "always-show-made-in"
      | "has-ingredients"
      | "has-products"
  }
  /**
   * Base attributes: {@link BaseRecipePrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"has-ingredient-item"`: {@link HasIngredientItemRecipePrototypeFilter}
   * - `"has-ingredient-fluid"`: {@link HasIngredientFluidRecipePrototypeFilter}
   * - `"has-product-item"`: {@link HasProductItemRecipePrototypeFilter}
   * - `"has-product-fluid"`: {@link HasProductFluidRecipePrototypeFilter}
   * - `"subgroup"`: {@link SubgroupRecipePrototypeFilter}
   * - `"category"`: {@link CategoryRecipePrototypeFilter}
   * - `"energy"`: {@link EnergyRecipePrototypeFilter}
   * - `"emissions-multiplier"`: {@link EmissionsMultiplierRecipePrototypeFilter}
   * - `"request-paste-multiplier"`: {@link RequestPasteMultiplierRecipePrototypeFilter}
   * - `"overload-multiplier"`: {@link OverloadMultiplierRecipePrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RecipePrototypeFilter.html Online documentation}
   */
  export type RecipePrototypeFilter =
    | HasIngredientItemRecipePrototypeFilter
    | HasIngredientFluidRecipePrototypeFilter
    | HasProductItemRecipePrototypeFilter
    | HasProductFluidRecipePrototypeFilter
    | SubgroupRecipePrototypeFilter
    | CategoryRecipePrototypeFilter
    | EnergyRecipePrototypeFilter
    | EmissionsMultiplierRecipePrototypeFilter
    | RequestPasteMultiplierRecipePrototypeFilter
    | OverloadMultiplierRecipePrototypeFilter
    | OtherRecipePrototypeFilter
  /**
   * Write form of {@link RecipePrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/RecipePrototypeFilter.html Online documentation}
   */
  export type RecipePrototypeFilterWrite =
    | HasIngredientItemRecipePrototypeFilterWrite
    | HasIngredientFluidRecipePrototypeFilterWrite
    | HasProductItemRecipePrototypeFilterWrite
    | HasProductFluidRecipePrototypeFilterWrite
    | SubgroupRecipePrototypeFilter
    | CategoryRecipePrototypeFilter
    | EnergyRecipePrototypeFilterWrite
    | EmissionsMultiplierRecipePrototypeFilterWrite
    | RequestPasteMultiplierRecipePrototypeFilterWrite
    | OverloadMultiplierRecipePrototypeFilterWrite
    | OtherRecipePrototypeFilter
  /**
   * Common attributes to all variants of {@link AchievementPrototypeFilter}.
   */
  export interface BaseAchievementPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "allowed-without-fight" | "type"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link AchievementPrototypeFilter}.
   */
  export interface TypeAchievementPrototypeFilter extends BaseAchievementPrototypeFilter {
    readonly filter: "type"
    /**
     * The prototype type, or a list of acceptable types.
     */
    readonly type: string | string[]
  }
  /**
   * Variants of {@link AchievementPrototypeFilter} with no additional attributes.
   */
  export interface OtherAchievementPrototypeFilter extends BaseAchievementPrototypeFilter {
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "allowed-without-fight"
  }
  /**
   * Base attributes: {@link BaseAchievementPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeAchievementPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/AchievementPrototypeFilter.html Online documentation}
   */
  export type AchievementPrototypeFilter = TypeAchievementPrototypeFilter | OtherAchievementPrototypeFilter
  export interface VirtualSignalPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "special-signal"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * Common attributes to all variants of {@link EquipmentPrototypeFilter}.
   */
  export interface BaseEquipmentPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "item-to-place" | "type"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link EquipmentPrototypeFilter}.
   */
  export interface TypeEquipmentPrototypeFilter extends BaseEquipmentPrototypeFilter {
    readonly filter: "type"
    /**
     * The prototype type, or a list of acceptable types.
     */
    readonly type: string | string[]
  }
  /**
   * Variants of {@link EquipmentPrototypeFilter} with no additional attributes.
   */
  export interface OtherEquipmentPrototypeFilter extends BaseEquipmentPrototypeFilter {
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter" | "item-to-place"
  }
  /**
   * Base attributes: {@link BaseEquipmentPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEquipmentPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EquipmentPrototypeFilter.html Online documentation}
   */
  export type EquipmentPrototypeFilter = TypeEquipmentPrototypeFilter | OtherEquipmentPrototypeFilter
  /**
   * Common attributes to all variants of {@link FluidPrototypeFilter}.
   */
  export interface BaseFluidPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "name"
      | "subgroup"
      | "default-temperature"
      | "max-temperature"
      | "heat-capacity"
      | "fuel-value"
      | "emissions-multiplier"
      | "gas-temperature"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link FluidPrototypeFilter}.
   *
   * For use within nested filters such as the `has-product-fluid` filter of array[{@link RecipePrototypeFilter}].
   *
   * To get a specific prototype by name, see {@link LuaPrototypes#fluid LuaPrototypes::fluid}.
   */
  export interface NameFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "name"
    /**
     * The prototype name, or list of acceptable names.
     */
    readonly name: string | string[]
  }
  /**
   * `"subgroup"` variant of {@link FluidPrototypeFilter}.
   */
  export interface SubgroupFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "subgroup"
    /**
     * A {@link LuaItemSubGroup} name
     */
    readonly subgroup: string
  }
  /**
   * `"default-temperature"` variant of {@link FluidPrototypeFilter}.
   */
  export interface DefaultTemperatureFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "default-temperature"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface DefaultTemperatureFluidPrototypeFilterWrite extends BaseFluidPrototypeFilter {
    readonly filter: "default-temperature"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"max-temperature"` variant of {@link FluidPrototypeFilter}.
   */
  export interface MaxTemperatureFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "max-temperature"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface MaxTemperatureFluidPrototypeFilterWrite extends BaseFluidPrototypeFilter {
    readonly filter: "max-temperature"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"heat-capacity"` variant of {@link FluidPrototypeFilter}.
   */
  export interface HeatCapacityFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "heat-capacity"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface HeatCapacityFluidPrototypeFilterWrite extends BaseFluidPrototypeFilter {
    readonly filter: "heat-capacity"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"fuel-value"` variant of {@link FluidPrototypeFilter}.
   */
  export interface FuelValueFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "fuel-value"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface FuelValueFluidPrototypeFilterWrite extends BaseFluidPrototypeFilter {
    readonly filter: "fuel-value"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"emissions-multiplier"` variant of {@link FluidPrototypeFilter}.
   */
  export interface EmissionsMultiplierFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "emissions-multiplier"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface EmissionsMultiplierFluidPrototypeFilterWrite extends BaseFluidPrototypeFilter {
    readonly filter: "emissions-multiplier"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"gas-temperature"` variant of {@link FluidPrototypeFilter}.
   */
  export interface GasTemperatureFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "gas-temperature"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface GasTemperatureFluidPrototypeFilterWrite extends BaseFluidPrototypeFilter {
    readonly filter: "gas-temperature"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * Variants of {@link FluidPrototypeFilter} with no additional attributes.
   */
  export interface OtherFluidPrototypeFilter extends BaseFluidPrototypeFilter {
    readonly filter: "hidden" | "hidden-in-factoriopedia" | "is-parameter"
  }
  /**
   * Base attributes: {@link BaseFluidPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NameFluidPrototypeFilter}
   * - `"subgroup"`: {@link SubgroupFluidPrototypeFilter}
   * - `"default-temperature"`: {@link DefaultTemperatureFluidPrototypeFilter}
   * - `"max-temperature"`: {@link MaxTemperatureFluidPrototypeFilter}
   * - `"heat-capacity"`: {@link HeatCapacityFluidPrototypeFilter}
   * - `"fuel-value"`: {@link FuelValueFluidPrototypeFilter}
   * - `"emissions-multiplier"`: {@link EmissionsMultiplierFluidPrototypeFilter}
   * - `"gas-temperature"`: {@link GasTemperatureFluidPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidPrototypeFilter.html Online documentation}
   */
  export type FluidPrototypeFilter =
    | NameFluidPrototypeFilter
    | SubgroupFluidPrototypeFilter
    | DefaultTemperatureFluidPrototypeFilter
    | MaxTemperatureFluidPrototypeFilter
    | HeatCapacityFluidPrototypeFilter
    | FuelValueFluidPrototypeFilter
    | EmissionsMultiplierFluidPrototypeFilter
    | GasTemperatureFluidPrototypeFilter
    | OtherFluidPrototypeFilter
  /**
   * Write form of {@link FluidPrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/FluidPrototypeFilter.html Online documentation}
   */
  export type FluidPrototypeFilterWrite =
    | NameFluidPrototypeFilter
    | SubgroupFluidPrototypeFilter
    | DefaultTemperatureFluidPrototypeFilterWrite
    | MaxTemperatureFluidPrototypeFilterWrite
    | HeatCapacityFluidPrototypeFilterWrite
    | FuelValueFluidPrototypeFilterWrite
    | EmissionsMultiplierFluidPrototypeFilterWrite
    | GasTemperatureFluidPrototypeFilterWrite
    | OtherFluidPrototypeFilter
  /**
   * Common attributes to all variants of {@link EntityPrototypeFilter}.
   */
  export interface BaseEntityPrototypeFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "flying-robot"
      | "robot-with-logistics-interface"
      | "rail"
      | "ghost"
      | "explosion"
      | "vehicle"
      | "crafting-machine"
      | "rolling-stock"
      | "turret"
      | "transport-belt-connectable"
      | "wall-connectable"
      | "buildable"
      | "placable-in-editor"
      | "clonable"
      | "selectable"
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "entity-with-health"
      | "building"
      | "fast-replaceable"
      | "uses-direction"
      | "minable"
      | "circuit-connectable"
      | "autoplace"
      | "blueprintable"
      | "item-to-place"
      | "name"
      | "type"
      | "collision-mask"
      | "flag"
      | "selection-priority"
      | "emissions-per-second"
      | "crafting-category"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link EntityPrototypeFilter}.
   *
   * For use within nested filters such as the `place-result` filter of array[{@link ItemPrototypeFilter}].
   *
   * To get a specific prototype by name, see {@link LuaPrototypes#entity LuaPrototypes::entity}.
   */
  export interface NameEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "name"
    /**
     * The prototype name, or list of acceptable names.
     */
    readonly name: string | string[]
  }
  /**
   * `"type"` variant of {@link EntityPrototypeFilter}.
   *
   * Usage example:
   *
   * ```
   * prototypes.get_entity_filtered({{filter = "type", type = "unit"}})
   * ```
   */
  export interface TypeEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "type"
    /**
     * The prototype type, or a list of acceptable types.
     */
    readonly type: string | string[]
  }
  /**
   * `"collision-mask"` variant of {@link EntityPrototypeFilter}.
   *
   * Usage example:
   *
   * ```
   * prototypes.get_entity_filtered({{filter = "collision-mask", mask = "player", mask_mode = "collides"}})
   * ```
   */
  export interface CollisionMaskEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "collision-mask"
    /**
     * Name of one {@link LuaCollisionLayerPrototype layer} or a full collision mask.
     */
    readonly mask: CollisionLayerID | CollisionMask
    readonly mask_mode: "collides" | "layers-equals" | "contains-any" | "contains-all"
  }
  /**
   * `"flag"` variant of {@link EntityPrototypeFilter}.
   *
   * Usage example:
   *
   * ```
   * prototypes.get_entity_filtered({{filter = "flag", flag = "placeable-player"}, {filter = "flag", flag = "placeable-enemy", mode = "and"}})
   * ```
   */
  export interface FlagEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "flag"
    readonly flag: EntityPrototypeFlag
  }
  /**
   * `"selection-priority"` variant of {@link EntityPrototypeFilter}.
   */
  export interface SelectionPriorityEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "selection-priority"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: uint8
  }
  export interface SelectionPriorityEntityPrototypeFilterWrite extends BaseEntityPrototypeFilter {
    readonly filter: "selection-priority"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: uint8
  }
  /**
   * `"emissions-per-second"` variant of {@link EntityPrototypeFilter}.
   */
  export interface EmissionsPerSecondEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "emissions-per-second"
    /**
     * The name of a pollutant type to check.
     */
    readonly pollutant: string
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  export interface EmissionsPerSecondEntityPrototypeFilterWrite extends BaseEntityPrototypeFilter {
    readonly filter: "emissions-per-second"
    /**
     * The name of a pollutant type to check.
     */
    readonly pollutant: string
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: double
  }
  /**
   * `"crafting-category"` variant of {@link EntityPrototypeFilter}.
   */
  export interface CraftingCategoryEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter: "crafting-category"
    /**
     * Matches if the prototype is for a crafting machine with this {@link LuaEntityPrototype#crafting_categories crafting category}.
     */
    readonly crafting_category: string
  }
  /**
   * Variants of {@link EntityPrototypeFilter} with no additional attributes.
   */
  export interface OtherEntityPrototypeFilter extends BaseEntityPrototypeFilter {
    readonly filter:
      | "flying-robot"
      | "robot-with-logistics-interface"
      | "rail"
      | "ghost"
      | "explosion"
      | "vehicle"
      | "crafting-machine"
      | "rolling-stock"
      | "turret"
      | "transport-belt-connectable"
      | "wall-connectable"
      | "buildable"
      | "placable-in-editor"
      | "clonable"
      | "selectable"
      | "hidden"
      | "hidden-in-factoriopedia"
      | "is-parameter"
      | "entity-with-health"
      | "building"
      | "fast-replaceable"
      | "uses-direction"
      | "minable"
      | "circuit-connectable"
      | "autoplace"
      | "blueprintable"
      | "item-to-place"
  }
  /**
   * Base attributes: {@link BaseEntityPrototypeFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NameEntityPrototypeFilter}
   * - `"type"`: {@link TypeEntityPrototypeFilter}
   * - `"collision-mask"`: {@link CollisionMaskEntityPrototypeFilter}
   * - `"flag"`: {@link FlagEntityPrototypeFilter}
   * - `"selection-priority"`: {@link SelectionPriorityEntityPrototypeFilter}
   * - `"emissions-per-second"`: {@link EmissionsPerSecondEntityPrototypeFilter}
   * - `"crafting-category"`: {@link CraftingCategoryEntityPrototypeFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityPrototypeFilter.html Online documentation}
   */
  export type EntityPrototypeFilter =
    | NameEntityPrototypeFilter
    | TypeEntityPrototypeFilter
    | CollisionMaskEntityPrototypeFilter
    | FlagEntityPrototypeFilter
    | SelectionPriorityEntityPrototypeFilter
    | EmissionsPerSecondEntityPrototypeFilter
    | CraftingCategoryEntityPrototypeFilter
    | OtherEntityPrototypeFilter
  /**
   * Write form of {@link EntityPrototypeFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/EntityPrototypeFilter.html Online documentation}
   */
  export type EntityPrototypeFilterWrite =
    | NameEntityPrototypeFilter
    | TypeEntityPrototypeFilter
    | CollisionMaskEntityPrototypeFilter
    | FlagEntityPrototypeFilter
    | SelectionPriorityEntityPrototypeFilterWrite
    | EmissionsPerSecondEntityPrototypeFilterWrite
    | CraftingCategoryEntityPrototypeFilter
    | OtherEntityPrototypeFilter
  /**
   * Common attributes to all variants of {@link LuaSegmentedUnitDiedEventFilter}.
   */
  export interface BaseSegmentedUnitDiedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link LuaSegmentedUnitDiedEventFilter}.
   */
  export interface NameSegmentedUnitDiedEventFilter extends BaseSegmentedUnitDiedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * Base attributes: {@link BaseSegmentedUnitDiedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NameSegmentedUnitDiedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaSegmentedUnitDiedEventFilter.html Online documentation}
   */
  export type LuaSegmentedUnitDiedEventFilter = NameSegmentedUnitDiedEventFilter
  /**
   * Common attributes to all variants of {@link LuaScriptRaisedTeleportedEventFilter}.
   */
  export interface BaseScriptRaisedTeleportedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaScriptRaisedTeleportedEventFilter}.
   */
  export interface TypeScriptRaisedTeleportedEventFilter extends BaseScriptRaisedTeleportedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaScriptRaisedTeleportedEventFilter}.
   */
  export interface NameScriptRaisedTeleportedEventFilter extends BaseScriptRaisedTeleportedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaScriptRaisedTeleportedEventFilter}.
   */
  export interface GhostTypeScriptRaisedTeleportedEventFilter extends BaseScriptRaisedTeleportedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaScriptRaisedTeleportedEventFilter}.
   */
  export interface GhostNameScriptRaisedTeleportedEventFilter extends BaseScriptRaisedTeleportedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaScriptRaisedTeleportedEventFilter} with no additional attributes.
   */
  export interface OtherScriptRaisedTeleportedEventFilter extends BaseScriptRaisedTeleportedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseScriptRaisedTeleportedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeScriptRaisedTeleportedEventFilter}
   * - `"name"`: {@link NameScriptRaisedTeleportedEventFilter}
   * - `"ghost_type"`: {@link GhostTypeScriptRaisedTeleportedEventFilter}
   * - `"ghost_name"`: {@link GhostNameScriptRaisedTeleportedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaScriptRaisedTeleportedEventFilter.html Online documentation}
   */
  export type LuaScriptRaisedTeleportedEventFilter =
    | TypeScriptRaisedTeleportedEventFilter
    | NameScriptRaisedTeleportedEventFilter
    | GhostTypeScriptRaisedTeleportedEventFilter
    | GhostNameScriptRaisedTeleportedEventFilter
    | OtherScriptRaisedTeleportedEventFilter
  /**
   * Common attributes to all variants of {@link LuaPreRobotMinedEntityEventFilter}.
   */
  export interface BasePreRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPreRobotMinedEntityEventFilter}.
   */
  export interface TypePreRobotMinedEntityEventFilter extends BasePreRobotMinedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPreRobotMinedEntityEventFilter}.
   */
  export interface NamePreRobotMinedEntityEventFilter extends BasePreRobotMinedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPreRobotMinedEntityEventFilter}.
   */
  export interface GhostTypePreRobotMinedEntityEventFilter extends BasePreRobotMinedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPreRobotMinedEntityEventFilter}.
   */
  export interface GhostNamePreRobotMinedEntityEventFilter extends BasePreRobotMinedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPreRobotMinedEntityEventFilter} with no additional attributes.
   */
  export interface OtherPreRobotMinedEntityEventFilter extends BasePreRobotMinedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePreRobotMinedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePreRobotMinedEntityEventFilter}
   * - `"name"`: {@link NamePreRobotMinedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePreRobotMinedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePreRobotMinedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPreRobotMinedEntityEventFilter.html Online documentation}
   */
  export type LuaPreRobotMinedEntityEventFilter =
    | TypePreRobotMinedEntityEventFilter
    | NamePreRobotMinedEntityEventFilter
    | GhostTypePreRobotMinedEntityEventFilter
    | GhostNamePreRobotMinedEntityEventFilter
    | OtherPreRobotMinedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaScriptRaisedBuiltEventFilter}.
   */
  export interface BaseScriptRaisedBuiltEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaScriptRaisedBuiltEventFilter}.
   */
  export interface TypeScriptRaisedBuiltEventFilter extends BaseScriptRaisedBuiltEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaScriptRaisedBuiltEventFilter}.
   */
  export interface NameScriptRaisedBuiltEventFilter extends BaseScriptRaisedBuiltEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaScriptRaisedBuiltEventFilter}.
   */
  export interface GhostTypeScriptRaisedBuiltEventFilter extends BaseScriptRaisedBuiltEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaScriptRaisedBuiltEventFilter}.
   */
  export interface GhostNameScriptRaisedBuiltEventFilter extends BaseScriptRaisedBuiltEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaScriptRaisedBuiltEventFilter} with no additional attributes.
   */
  export interface OtherScriptRaisedBuiltEventFilter extends BaseScriptRaisedBuiltEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseScriptRaisedBuiltEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeScriptRaisedBuiltEventFilter}
   * - `"name"`: {@link NameScriptRaisedBuiltEventFilter}
   * - `"ghost_type"`: {@link GhostTypeScriptRaisedBuiltEventFilter}
   * - `"ghost_name"`: {@link GhostNameScriptRaisedBuiltEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaScriptRaisedBuiltEventFilter.html Online documentation}
   */
  export type LuaScriptRaisedBuiltEventFilter =
    | TypeScriptRaisedBuiltEventFilter
    | NameScriptRaisedBuiltEventFilter
    | GhostTypeScriptRaisedBuiltEventFilter
    | GhostNameScriptRaisedBuiltEventFilter
    | OtherScriptRaisedBuiltEventFilter
  /**
   * Common attributes to all variants of {@link LuaPlatformMinedEntityEventFilter}.
   */
  export interface BasePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPlatformMinedEntityEventFilter}.
   */
  export interface TypePlatformMinedEntityEventFilter extends BasePlatformMinedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPlatformMinedEntityEventFilter}.
   */
  export interface NamePlatformMinedEntityEventFilter extends BasePlatformMinedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPlatformMinedEntityEventFilter}.
   */
  export interface GhostTypePlatformMinedEntityEventFilter extends BasePlatformMinedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPlatformMinedEntityEventFilter}.
   */
  export interface GhostNamePlatformMinedEntityEventFilter extends BasePlatformMinedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPlatformMinedEntityEventFilter} with no additional attributes.
   */
  export interface OtherPlatformMinedEntityEventFilter extends BasePlatformMinedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePlatformMinedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePlatformMinedEntityEventFilter}
   * - `"name"`: {@link NamePlatformMinedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePlatformMinedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePlatformMinedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPlatformMinedEntityEventFilter.html Online documentation}
   */
  export type LuaPlatformMinedEntityEventFilter =
    | TypePlatformMinedEntityEventFilter
    | NamePlatformMinedEntityEventFilter
    | GhostTypePlatformMinedEntityEventFilter
    | GhostNamePlatformMinedEntityEventFilter
    | OtherPlatformMinedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaRobotBuiltEntityEventFilter}.
   */
  export interface BaseRobotBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
      | "force"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaRobotBuiltEntityEventFilter}.
   */
  export interface TypeRobotBuiltEntityEventFilter extends BaseRobotBuiltEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaRobotBuiltEntityEventFilter}.
   */
  export interface NameRobotBuiltEntityEventFilter extends BaseRobotBuiltEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaRobotBuiltEntityEventFilter}.
   */
  export interface GhostTypeRobotBuiltEntityEventFilter extends BaseRobotBuiltEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaRobotBuiltEntityEventFilter}.
   */
  export interface GhostNameRobotBuiltEntityEventFilter extends BaseRobotBuiltEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * `"force"` variant of {@link LuaRobotBuiltEntityEventFilter}.
   */
  export interface ForceRobotBuiltEntityEventFilter extends BaseRobotBuiltEntityEventFilter {
    readonly filter: "force"
    /**
     * The entity force
     */
    readonly force: string
  }
  /**
   * Variants of {@link LuaRobotBuiltEntityEventFilter} with no additional attributes.
   */
  export interface OtherRobotBuiltEntityEventFilter extends BaseRobotBuiltEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseRobotBuiltEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeRobotBuiltEntityEventFilter}
   * - `"name"`: {@link NameRobotBuiltEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypeRobotBuiltEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNameRobotBuiltEntityEventFilter}
   * - `"force"`: {@link ForceRobotBuiltEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaRobotBuiltEntityEventFilter.html Online documentation}
   */
  export type LuaRobotBuiltEntityEventFilter =
    | TypeRobotBuiltEntityEventFilter
    | NameRobotBuiltEntityEventFilter
    | GhostTypeRobotBuiltEntityEventFilter
    | GhostNameRobotBuiltEntityEventFilter
    | ForceRobotBuiltEntityEventFilter
    | OtherRobotBuiltEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaPrePlayerMinedEntityEventFilter}.
   */
  export interface BasePrePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPrePlayerMinedEntityEventFilter}.
   */
  export interface TypePrePlayerMinedEntityEventFilter extends BasePrePlayerMinedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPrePlayerMinedEntityEventFilter}.
   */
  export interface NamePrePlayerMinedEntityEventFilter extends BasePrePlayerMinedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPrePlayerMinedEntityEventFilter}.
   */
  export interface GhostTypePrePlayerMinedEntityEventFilter extends BasePrePlayerMinedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPrePlayerMinedEntityEventFilter}.
   */
  export interface GhostNamePrePlayerMinedEntityEventFilter extends BasePrePlayerMinedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPrePlayerMinedEntityEventFilter} with no additional attributes.
   */
  export interface OtherPrePlayerMinedEntityEventFilter extends BasePrePlayerMinedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePrePlayerMinedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePrePlayerMinedEntityEventFilter}
   * - `"name"`: {@link NamePrePlayerMinedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePrePlayerMinedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePrePlayerMinedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPrePlayerMinedEntityEventFilter.html Online documentation}
   */
  export type LuaPrePlayerMinedEntityEventFilter =
    | TypePrePlayerMinedEntityEventFilter
    | NamePrePlayerMinedEntityEventFilter
    | GhostTypePrePlayerMinedEntityEventFilter
    | GhostNamePrePlayerMinedEntityEventFilter
    | OtherPrePlayerMinedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaEntityDeconstructionCancelledEventFilter}.
   */
  export interface BaseEntityDeconstructionCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaEntityDeconstructionCancelledEventFilter}.
   */
  export interface TypeEntityDeconstructionCancelledEventFilter extends BaseEntityDeconstructionCancelledEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaEntityDeconstructionCancelledEventFilter}.
   */
  export interface NameEntityDeconstructionCancelledEventFilter extends BaseEntityDeconstructionCancelledEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaEntityDeconstructionCancelledEventFilter}.
   */
  export interface GhostTypeEntityDeconstructionCancelledEventFilter extends BaseEntityDeconstructionCancelledEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaEntityDeconstructionCancelledEventFilter}.
   */
  export interface GhostNameEntityDeconstructionCancelledEventFilter extends BaseEntityDeconstructionCancelledEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaEntityDeconstructionCancelledEventFilter} with no additional attributes.
   */
  export interface OtherEntityDeconstructionCancelledEventFilter extends BaseEntityDeconstructionCancelledEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseEntityDeconstructionCancelledEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEntityDeconstructionCancelledEventFilter}
   * - `"name"`: {@link NameEntityDeconstructionCancelledEventFilter}
   * - `"ghost_type"`: {@link GhostTypeEntityDeconstructionCancelledEventFilter}
   * - `"ghost_name"`: {@link GhostNameEntityDeconstructionCancelledEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityDeconstructionCancelledEventFilter.html Online documentation}
   */
  export type LuaEntityDeconstructionCancelledEventFilter =
    | TypeEntityDeconstructionCancelledEventFilter
    | NameEntityDeconstructionCancelledEventFilter
    | GhostTypeEntityDeconstructionCancelledEventFilter
    | GhostNameEntityDeconstructionCancelledEventFilter
    | OtherEntityDeconstructionCancelledEventFilter
  /**
   * Common attributes to all variants of {@link LuaPreGhostUpgradedEventFilter}.
   */
  export interface BasePreGhostUpgradedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPreGhostUpgradedEventFilter}.
   */
  export interface TypePreGhostUpgradedEventFilter extends BasePreGhostUpgradedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPreGhostUpgradedEventFilter}.
   */
  export interface NamePreGhostUpgradedEventFilter extends BasePreGhostUpgradedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPreGhostUpgradedEventFilter}.
   */
  export interface GhostTypePreGhostUpgradedEventFilter extends BasePreGhostUpgradedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPreGhostUpgradedEventFilter}.
   */
  export interface GhostNamePreGhostUpgradedEventFilter extends BasePreGhostUpgradedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPreGhostUpgradedEventFilter} with no additional attributes.
   */
  export interface OtherPreGhostUpgradedEventFilter extends BasePreGhostUpgradedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePreGhostUpgradedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePreGhostUpgradedEventFilter}
   * - `"name"`: {@link NamePreGhostUpgradedEventFilter}
   * - `"ghost_type"`: {@link GhostTypePreGhostUpgradedEventFilter}
   * - `"ghost_name"`: {@link GhostNamePreGhostUpgradedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPreGhostUpgradedEventFilter.html Online documentation}
   */
  export type LuaPreGhostUpgradedEventFilter =
    | TypePreGhostUpgradedEventFilter
    | NamePreGhostUpgradedEventFilter
    | GhostTypePreGhostUpgradedEventFilter
    | GhostNamePreGhostUpgradedEventFilter
    | OtherPreGhostUpgradedEventFilter
  /**
   * Common attributes to all variants of {@link LuaPlatformBuiltEntityEventFilter}.
   */
  export interface BasePlatformBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
      | "force"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPlatformBuiltEntityEventFilter}.
   */
  export interface TypePlatformBuiltEntityEventFilter extends BasePlatformBuiltEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPlatformBuiltEntityEventFilter}.
   */
  export interface NamePlatformBuiltEntityEventFilter extends BasePlatformBuiltEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPlatformBuiltEntityEventFilter}.
   */
  export interface GhostTypePlatformBuiltEntityEventFilter extends BasePlatformBuiltEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPlatformBuiltEntityEventFilter}.
   */
  export interface GhostNamePlatformBuiltEntityEventFilter extends BasePlatformBuiltEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * `"force"` variant of {@link LuaPlatformBuiltEntityEventFilter}.
   */
  export interface ForcePlatformBuiltEntityEventFilter extends BasePlatformBuiltEntityEventFilter {
    readonly filter: "force"
    /**
     * The entity force
     */
    readonly force: string
  }
  /**
   * Variants of {@link LuaPlatformBuiltEntityEventFilter} with no additional attributes.
   */
  export interface OtherPlatformBuiltEntityEventFilter extends BasePlatformBuiltEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePlatformBuiltEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePlatformBuiltEntityEventFilter}
   * - `"name"`: {@link NamePlatformBuiltEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePlatformBuiltEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePlatformBuiltEntityEventFilter}
   * - `"force"`: {@link ForcePlatformBuiltEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPlatformBuiltEntityEventFilter.html Online documentation}
   */
  export type LuaPlatformBuiltEntityEventFilter =
    | TypePlatformBuiltEntityEventFilter
    | NamePlatformBuiltEntityEventFilter
    | GhostTypePlatformBuiltEntityEventFilter
    | GhostNamePlatformBuiltEntityEventFilter
    | ForcePlatformBuiltEntityEventFilter
    | OtherPlatformBuiltEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaPrePlatformMinedEntityEventFilter}.
   */
  export interface BasePrePlatformMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPrePlatformMinedEntityEventFilter}.
   */
  export interface TypePrePlatformMinedEntityEventFilter extends BasePrePlatformMinedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPrePlatformMinedEntityEventFilter}.
   */
  export interface NamePrePlatformMinedEntityEventFilter extends BasePrePlatformMinedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPrePlatformMinedEntityEventFilter}.
   */
  export interface GhostTypePrePlatformMinedEntityEventFilter extends BasePrePlatformMinedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPrePlatformMinedEntityEventFilter}.
   */
  export interface GhostNamePrePlatformMinedEntityEventFilter extends BasePrePlatformMinedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPrePlatformMinedEntityEventFilter} with no additional attributes.
   */
  export interface OtherPrePlatformMinedEntityEventFilter extends BasePrePlatformMinedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePrePlatformMinedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePrePlatformMinedEntityEventFilter}
   * - `"name"`: {@link NamePrePlatformMinedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePrePlatformMinedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePrePlatformMinedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPrePlatformMinedEntityEventFilter.html Online documentation}
   */
  export type LuaPrePlatformMinedEntityEventFilter =
    | TypePrePlatformMinedEntityEventFilter
    | NamePrePlatformMinedEntityEventFilter
    | GhostTypePrePlatformMinedEntityEventFilter
    | GhostNamePrePlatformMinedEntityEventFilter
    | OtherPrePlatformMinedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaEntityClonedEventFilter}.
   */
  export interface BaseEntityClonedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaEntityClonedEventFilter}.
   */
  export interface TypeEntityClonedEventFilter extends BaseEntityClonedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaEntityClonedEventFilter}.
   */
  export interface NameEntityClonedEventFilter extends BaseEntityClonedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaEntityClonedEventFilter}.
   */
  export interface GhostTypeEntityClonedEventFilter extends BaseEntityClonedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaEntityClonedEventFilter}.
   */
  export interface GhostNameEntityClonedEventFilter extends BaseEntityClonedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaEntityClonedEventFilter} with no additional attributes.
   */
  export interface OtherEntityClonedEventFilter extends BaseEntityClonedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseEntityClonedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEntityClonedEventFilter}
   * - `"name"`: {@link NameEntityClonedEventFilter}
   * - `"ghost_type"`: {@link GhostTypeEntityClonedEventFilter}
   * - `"ghost_name"`: {@link GhostNameEntityClonedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityClonedEventFilter.html Online documentation}
   */
  export type LuaEntityClonedEventFilter =
    | TypeEntityClonedEventFilter
    | NameEntityClonedEventFilter
    | GhostTypeEntityClonedEventFilter
    | GhostNameEntityClonedEventFilter
    | OtherEntityClonedEventFilter
  /**
   * Common attributes to all variants of {@link LuaPlayerRepairedEntityEventFilter}.
   */
  export interface BasePlayerRepairedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPlayerRepairedEntityEventFilter}.
   */
  export interface TypePlayerRepairedEntityEventFilter extends BasePlayerRepairedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPlayerRepairedEntityEventFilter}.
   */
  export interface NamePlayerRepairedEntityEventFilter extends BasePlayerRepairedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPlayerRepairedEntityEventFilter}.
   */
  export interface GhostTypePlayerRepairedEntityEventFilter extends BasePlayerRepairedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPlayerRepairedEntityEventFilter}.
   */
  export interface GhostNamePlayerRepairedEntityEventFilter extends BasePlayerRepairedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPlayerRepairedEntityEventFilter} with no additional attributes.
   */
  export interface OtherPlayerRepairedEntityEventFilter extends BasePlayerRepairedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePlayerRepairedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePlayerRepairedEntityEventFilter}
   * - `"name"`: {@link NamePlayerRepairedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePlayerRepairedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePlayerRepairedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPlayerRepairedEntityEventFilter.html Online documentation}
   */
  export type LuaPlayerRepairedEntityEventFilter =
    | TypePlayerRepairedEntityEventFilter
    | NamePlayerRepairedEntityEventFilter
    | GhostTypePlayerRepairedEntityEventFilter
    | GhostNamePlayerRepairedEntityEventFilter
    | OtherPlayerRepairedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaPostEntityDiedEventFilter}.
   */
  export interface BasePostEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "type"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPostEntityDiedEventFilter}.
   */
  export interface TypePostEntityDiedEventFilter extends BasePostEntityDiedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * Base attributes: {@link BasePostEntityDiedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePostEntityDiedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPostEntityDiedEventFilter.html Online documentation}
   */
  export type LuaPostEntityDiedEventFilter = TypePostEntityDiedEventFilter
  /**
   * Common attributes to all variants of {@link LuaScriptRaisedDestroySegmentedUnitEventFilter}.
   */
  export interface BaseScriptRaisedDestroySegmentedUnitEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link LuaScriptRaisedDestroySegmentedUnitEventFilter}.
   */
  export interface NameScriptRaisedDestroySegmentedUnitEventFilter extends BaseScriptRaisedDestroySegmentedUnitEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * Base attributes: {@link BaseScriptRaisedDestroySegmentedUnitEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NameScriptRaisedDestroySegmentedUnitEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaScriptRaisedDestroySegmentedUnitEventFilter.html Online documentation}
   */
  export type LuaScriptRaisedDestroySegmentedUnitEventFilter = NameScriptRaisedDestroySegmentedUnitEventFilter
  /**
   * Common attributes to all variants of {@link LuaSegmentedUnitDamagedEventFilter}.
   */
  export interface BaseSegmentedUnitDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "name" | "original-damage-amount" | "final-damage-amount" | "damage-type" | "final-health"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link LuaSegmentedUnitDamagedEventFilter}.
   */
  export interface NameSegmentedUnitDamagedEventFilter extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"original-damage-amount"` variant of {@link LuaSegmentedUnitDamagedEventFilter}.
   */
  export interface OriginalDamageAmountSegmentedUnitDamagedEventFilter extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "original-damage-amount"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface OriginalDamageAmountSegmentedUnitDamagedEventFilterWrite extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "original-damage-amount"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * `"final-damage-amount"` variant of {@link LuaSegmentedUnitDamagedEventFilter}.
   */
  export interface FinalDamageAmountSegmentedUnitDamagedEventFilter extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "final-damage-amount"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface FinalDamageAmountSegmentedUnitDamagedEventFilterWrite extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "final-damage-amount"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * `"damage-type"` variant of {@link LuaSegmentedUnitDamagedEventFilter}.
   */
  export interface DamageTypeSegmentedUnitDamagedEventFilter extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "damage-type"
    /**
     * A {@link LuaDamagePrototype} name.
     */
    readonly type: EntityType
  }
  /**
   * `"final-health"` variant of {@link LuaSegmentedUnitDamagedEventFilter}.
   */
  export interface FinalHealthSegmentedUnitDamagedEventFilter extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "final-health"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface FinalHealthSegmentedUnitDamagedEventFilterWrite extends BaseSegmentedUnitDamagedEventFilter {
    readonly filter: "final-health"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * Base attributes: {@link BaseSegmentedUnitDamagedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NameSegmentedUnitDamagedEventFilter}
   * - `"original-damage-amount"`: {@link OriginalDamageAmountSegmentedUnitDamagedEventFilter}
   * - `"final-damage-amount"`: {@link FinalDamageAmountSegmentedUnitDamagedEventFilter}
   * - `"damage-type"`: {@link DamageTypeSegmentedUnitDamagedEventFilter}
   * - `"final-health"`: {@link FinalHealthSegmentedUnitDamagedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaSegmentedUnitDamagedEventFilter.html Online documentation}
   */
  export type LuaSegmentedUnitDamagedEventFilter =
    | NameSegmentedUnitDamagedEventFilter
    | OriginalDamageAmountSegmentedUnitDamagedEventFilter
    | FinalDamageAmountSegmentedUnitDamagedEventFilter
    | DamageTypeSegmentedUnitDamagedEventFilter
    | FinalHealthSegmentedUnitDamagedEventFilter
  /**
   * Write form of {@link LuaSegmentedUnitDamagedEventFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaSegmentedUnitDamagedEventFilter.html Online documentation}
   */
  export type LuaSegmentedUnitDamagedEventFilterWrite =
    | NameSegmentedUnitDamagedEventFilter
    | OriginalDamageAmountSegmentedUnitDamagedEventFilterWrite
    | FinalDamageAmountSegmentedUnitDamagedEventFilterWrite
    | DamageTypeSegmentedUnitDamagedEventFilter
    | FinalHealthSegmentedUnitDamagedEventFilterWrite
  /**
   * Common attributes to all variants of {@link LuaPreGhostDeconstructedEventFilter}.
   */
  export interface BasePreGhostDeconstructedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPreGhostDeconstructedEventFilter}.
   */
  export interface TypePreGhostDeconstructedEventFilter extends BasePreGhostDeconstructedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPreGhostDeconstructedEventFilter}.
   */
  export interface NamePreGhostDeconstructedEventFilter extends BasePreGhostDeconstructedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPreGhostDeconstructedEventFilter}.
   */
  export interface GhostTypePreGhostDeconstructedEventFilter extends BasePreGhostDeconstructedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPreGhostDeconstructedEventFilter}.
   */
  export interface GhostNamePreGhostDeconstructedEventFilter extends BasePreGhostDeconstructedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPreGhostDeconstructedEventFilter} with no additional attributes.
   */
  export interface OtherPreGhostDeconstructedEventFilter extends BasePreGhostDeconstructedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePreGhostDeconstructedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePreGhostDeconstructedEventFilter}
   * - `"name"`: {@link NamePreGhostDeconstructedEventFilter}
   * - `"ghost_type"`: {@link GhostTypePreGhostDeconstructedEventFilter}
   * - `"ghost_name"`: {@link GhostNamePreGhostDeconstructedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPreGhostDeconstructedEventFilter.html Online documentation}
   */
  export type LuaPreGhostDeconstructedEventFilter =
    | TypePreGhostDeconstructedEventFilter
    | NamePreGhostDeconstructedEventFilter
    | GhostTypePreGhostDeconstructedEventFilter
    | GhostNamePreGhostDeconstructedEventFilter
    | OtherPreGhostDeconstructedEventFilter
  /**
   * Common attributes to all variants of {@link LuaPlayerMinedEntityEventFilter}.
   */
  export interface BasePlayerMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPlayerMinedEntityEventFilter}.
   */
  export interface TypePlayerMinedEntityEventFilter extends BasePlayerMinedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPlayerMinedEntityEventFilter}.
   */
  export interface NamePlayerMinedEntityEventFilter extends BasePlayerMinedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPlayerMinedEntityEventFilter}.
   */
  export interface GhostTypePlayerMinedEntityEventFilter extends BasePlayerMinedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPlayerMinedEntityEventFilter}.
   */
  export interface GhostNamePlayerMinedEntityEventFilter extends BasePlayerMinedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaPlayerMinedEntityEventFilter} with no additional attributes.
   */
  export interface OtherPlayerMinedEntityEventFilter extends BasePlayerMinedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePlayerMinedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePlayerMinedEntityEventFilter}
   * - `"name"`: {@link NamePlayerMinedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePlayerMinedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePlayerMinedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPlayerMinedEntityEventFilter.html Online documentation}
   */
  export type LuaPlayerMinedEntityEventFilter =
    | TypePlayerMinedEntityEventFilter
    | NamePlayerMinedEntityEventFilter
    | GhostTypePlayerMinedEntityEventFilter
    | GhostNamePlayerMinedEntityEventFilter
    | OtherPlayerMinedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaSectorScannedEventFilter}.
   */
  export interface BaseSectorScannedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaSectorScannedEventFilter}.
   */
  export interface TypeSectorScannedEventFilter extends BaseSectorScannedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaSectorScannedEventFilter}.
   */
  export interface NameSectorScannedEventFilter extends BaseSectorScannedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaSectorScannedEventFilter}.
   */
  export interface GhostTypeSectorScannedEventFilter extends BaseSectorScannedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaSectorScannedEventFilter}.
   */
  export interface GhostNameSectorScannedEventFilter extends BaseSectorScannedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaSectorScannedEventFilter} with no additional attributes.
   */
  export interface OtherSectorScannedEventFilter extends BaseSectorScannedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseSectorScannedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeSectorScannedEventFilter}
   * - `"name"`: {@link NameSectorScannedEventFilter}
   * - `"ghost_type"`: {@link GhostTypeSectorScannedEventFilter}
   * - `"ghost_name"`: {@link GhostNameSectorScannedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaSectorScannedEventFilter.html Online documentation}
   */
  export type LuaSectorScannedEventFilter =
    | TypeSectorScannedEventFilter
    | NameSectorScannedEventFilter
    | GhostTypeSectorScannedEventFilter
    | GhostNameSectorScannedEventFilter
    | OtherSectorScannedEventFilter
  /**
   * Common attributes to all variants of {@link LuaRobotMinedEntityEventFilter}.
   */
  export interface BaseRobotMinedEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaRobotMinedEntityEventFilter}.
   */
  export interface TypeRobotMinedEntityEventFilter extends BaseRobotMinedEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaRobotMinedEntityEventFilter}.
   */
  export interface NameRobotMinedEntityEventFilter extends BaseRobotMinedEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaRobotMinedEntityEventFilter}.
   */
  export interface GhostTypeRobotMinedEntityEventFilter extends BaseRobotMinedEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaRobotMinedEntityEventFilter}.
   */
  export interface GhostNameRobotMinedEntityEventFilter extends BaseRobotMinedEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaRobotMinedEntityEventFilter} with no additional attributes.
   */
  export interface OtherRobotMinedEntityEventFilter extends BaseRobotMinedEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseRobotMinedEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeRobotMinedEntityEventFilter}
   * - `"name"`: {@link NameRobotMinedEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypeRobotMinedEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNameRobotMinedEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaRobotMinedEntityEventFilter.html Online documentation}
   */
  export type LuaRobotMinedEntityEventFilter =
    | TypeRobotMinedEntityEventFilter
    | NameRobotMinedEntityEventFilter
    | GhostTypeRobotMinedEntityEventFilter
    | GhostNameRobotMinedEntityEventFilter
    | OtherRobotMinedEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaEntityMarkedForDeconstructionEventFilter}.
   */
  export interface BaseEntityMarkedForDeconstructionEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaEntityMarkedForDeconstructionEventFilter}.
   */
  export interface TypeEntityMarkedForDeconstructionEventFilter extends BaseEntityMarkedForDeconstructionEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaEntityMarkedForDeconstructionEventFilter}.
   */
  export interface NameEntityMarkedForDeconstructionEventFilter extends BaseEntityMarkedForDeconstructionEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaEntityMarkedForDeconstructionEventFilter}.
   */
  export interface GhostTypeEntityMarkedForDeconstructionEventFilter extends BaseEntityMarkedForDeconstructionEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaEntityMarkedForDeconstructionEventFilter}.
   */
  export interface GhostNameEntityMarkedForDeconstructionEventFilter extends BaseEntityMarkedForDeconstructionEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaEntityMarkedForDeconstructionEventFilter} with no additional attributes.
   */
  export interface OtherEntityMarkedForDeconstructionEventFilter extends BaseEntityMarkedForDeconstructionEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseEntityMarkedForDeconstructionEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEntityMarkedForDeconstructionEventFilter}
   * - `"name"`: {@link NameEntityMarkedForDeconstructionEventFilter}
   * - `"ghost_type"`: {@link GhostTypeEntityMarkedForDeconstructionEventFilter}
   * - `"ghost_name"`: {@link GhostNameEntityMarkedForDeconstructionEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityMarkedForDeconstructionEventFilter.html Online documentation}
   */
  export type LuaEntityMarkedForDeconstructionEventFilter =
    | TypeEntityMarkedForDeconstructionEventFilter
    | NameEntityMarkedForDeconstructionEventFilter
    | GhostTypeEntityMarkedForDeconstructionEventFilter
    | GhostNameEntityMarkedForDeconstructionEventFilter
    | OtherEntityMarkedForDeconstructionEventFilter
  /**
   * Common attributes to all variants of {@link LuaPostSegmentedUnitDiedEventFilter}.
   */
  export interface BasePostSegmentedUnitDiedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link LuaPostSegmentedUnitDiedEventFilter}.
   */
  export interface NamePostSegmentedUnitDiedEventFilter extends BasePostSegmentedUnitDiedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * Base attributes: {@link BasePostSegmentedUnitDiedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NamePostSegmentedUnitDiedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPostSegmentedUnitDiedEventFilter.html Online documentation}
   */
  export type LuaPostSegmentedUnitDiedEventFilter = NamePostSegmentedUnitDiedEventFilter
  /**
   * Common attributes to all variants of {@link LuaScriptRaisedReviveEventFilter}.
   */
  export interface BaseScriptRaisedReviveEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaScriptRaisedReviveEventFilter}.
   */
  export interface TypeScriptRaisedReviveEventFilter extends BaseScriptRaisedReviveEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaScriptRaisedReviveEventFilter}.
   */
  export interface NameScriptRaisedReviveEventFilter extends BaseScriptRaisedReviveEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaScriptRaisedReviveEventFilter}.
   */
  export interface GhostTypeScriptRaisedReviveEventFilter extends BaseScriptRaisedReviveEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaScriptRaisedReviveEventFilter}.
   */
  export interface GhostNameScriptRaisedReviveEventFilter extends BaseScriptRaisedReviveEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaScriptRaisedReviveEventFilter} with no additional attributes.
   */
  export interface OtherScriptRaisedReviveEventFilter extends BaseScriptRaisedReviveEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseScriptRaisedReviveEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeScriptRaisedReviveEventFilter}
   * - `"name"`: {@link NameScriptRaisedReviveEventFilter}
   * - `"ghost_type"`: {@link GhostTypeScriptRaisedReviveEventFilter}
   * - `"ghost_name"`: {@link GhostNameScriptRaisedReviveEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaScriptRaisedReviveEventFilter.html Online documentation}
   */
  export type LuaScriptRaisedReviveEventFilter =
    | TypeScriptRaisedReviveEventFilter
    | NameScriptRaisedReviveEventFilter
    | GhostTypeScriptRaisedReviveEventFilter
    | GhostNameScriptRaisedReviveEventFilter
    | OtherScriptRaisedReviveEventFilter
  /**
   * Common attributes to all variants of {@link LuaPlayerBuiltEntityEventFilter}.
   */
  export interface BasePlayerBuiltEntityEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
      | "force"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaPlayerBuiltEntityEventFilter}.
   */
  export interface TypePlayerBuiltEntityEventFilter extends BasePlayerBuiltEntityEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaPlayerBuiltEntityEventFilter}.
   */
  export interface NamePlayerBuiltEntityEventFilter extends BasePlayerBuiltEntityEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaPlayerBuiltEntityEventFilter}.
   */
  export interface GhostTypePlayerBuiltEntityEventFilter extends BasePlayerBuiltEntityEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaPlayerBuiltEntityEventFilter}.
   */
  export interface GhostNamePlayerBuiltEntityEventFilter extends BasePlayerBuiltEntityEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * `"force"` variant of {@link LuaPlayerBuiltEntityEventFilter}.
   */
  export interface ForcePlayerBuiltEntityEventFilter extends BasePlayerBuiltEntityEventFilter {
    readonly filter: "force"
    /**
     * The entity force
     */
    readonly force: string
  }
  /**
   * Variants of {@link LuaPlayerBuiltEntityEventFilter} with no additional attributes.
   */
  export interface OtherPlayerBuiltEntityEventFilter extends BasePlayerBuiltEntityEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BasePlayerBuiltEntityEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypePlayerBuiltEntityEventFilter}
   * - `"name"`: {@link NamePlayerBuiltEntityEventFilter}
   * - `"ghost_type"`: {@link GhostTypePlayerBuiltEntityEventFilter}
   * - `"ghost_name"`: {@link GhostNamePlayerBuiltEntityEventFilter}
   * - `"force"`: {@link ForcePlayerBuiltEntityEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaPlayerBuiltEntityEventFilter.html Online documentation}
   */
  export type LuaPlayerBuiltEntityEventFilter =
    | TypePlayerBuiltEntityEventFilter
    | NamePlayerBuiltEntityEventFilter
    | GhostTypePlayerBuiltEntityEventFilter
    | GhostNamePlayerBuiltEntityEventFilter
    | ForcePlayerBuiltEntityEventFilter
    | OtherPlayerBuiltEntityEventFilter
  /**
   * Common attributes to all variants of {@link LuaUpgradeCancelledEventFilter}.
   */
  export interface BaseUpgradeCancelledEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaUpgradeCancelledEventFilter}.
   */
  export interface TypeUpgradeCancelledEventFilter extends BaseUpgradeCancelledEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaUpgradeCancelledEventFilter}.
   */
  export interface NameUpgradeCancelledEventFilter extends BaseUpgradeCancelledEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaUpgradeCancelledEventFilter}.
   */
  export interface GhostTypeUpgradeCancelledEventFilter extends BaseUpgradeCancelledEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaUpgradeCancelledEventFilter}.
   */
  export interface GhostNameUpgradeCancelledEventFilter extends BaseUpgradeCancelledEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaUpgradeCancelledEventFilter} with no additional attributes.
   */
  export interface OtherUpgradeCancelledEventFilter extends BaseUpgradeCancelledEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseUpgradeCancelledEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeUpgradeCancelledEventFilter}
   * - `"name"`: {@link NameUpgradeCancelledEventFilter}
   * - `"ghost_type"`: {@link GhostTypeUpgradeCancelledEventFilter}
   * - `"ghost_name"`: {@link GhostNameUpgradeCancelledEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaUpgradeCancelledEventFilter.html Online documentation}
   */
  export type LuaUpgradeCancelledEventFilter =
    | TypeUpgradeCancelledEventFilter
    | NameUpgradeCancelledEventFilter
    | GhostTypeUpgradeCancelledEventFilter
    | GhostNameUpgradeCancelledEventFilter
    | OtherUpgradeCancelledEventFilter
  /**
   * Common attributes to all variants of {@link LuaEntityDamagedEventFilter}.
   */
  export interface BaseEntityDamagedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
      | "original-damage-amount"
      | "final-damage-amount"
      | "damage-type"
      | "final-health"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface TypeEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface NameEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface GhostTypeEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface GhostNameEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * `"original-damage-amount"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface OriginalDamageAmountEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "original-damage-amount"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface OriginalDamageAmountEntityDamagedEventFilterWrite extends BaseEntityDamagedEventFilter {
    readonly filter: "original-damage-amount"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * `"final-damage-amount"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface FinalDamageAmountEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "final-damage-amount"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface FinalDamageAmountEntityDamagedEventFilterWrite extends BaseEntityDamagedEventFilter {
    readonly filter: "final-damage-amount"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * `"damage-type"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface DamageTypeEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "damage-type"
    /**
     * A {@link LuaDamagePrototype} name.
     */
    readonly type: EntityType
  }
  /**
   * `"final-health"` variant of {@link LuaEntityDamagedEventFilter}.
   */
  export interface FinalHealthEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter: "final-health"
    readonly comparison: ComparatorStringRead
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  export interface FinalHealthEntityDamagedEventFilterWrite extends BaseEntityDamagedEventFilter {
    readonly filter: "final-health"
    readonly comparison: ComparatorString
    /**
     * The value to compare against.
     */
    readonly value: float
  }
  /**
   * Variants of {@link LuaEntityDamagedEventFilter} with no additional attributes.
   */
  export interface OtherEntityDamagedEventFilter extends BaseEntityDamagedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseEntityDamagedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEntityDamagedEventFilter}
   * - `"name"`: {@link NameEntityDamagedEventFilter}
   * - `"ghost_type"`: {@link GhostTypeEntityDamagedEventFilter}
   * - `"ghost_name"`: {@link GhostNameEntityDamagedEventFilter}
   * - `"original-damage-amount"`: {@link OriginalDamageAmountEntityDamagedEventFilter}
   * - `"final-damage-amount"`: {@link FinalDamageAmountEntityDamagedEventFilter}
   * - `"damage-type"`: {@link DamageTypeEntityDamagedEventFilter}
   * - `"final-health"`: {@link FinalHealthEntityDamagedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityDamagedEventFilter.html Online documentation}
   */
  export type LuaEntityDamagedEventFilter =
    | TypeEntityDamagedEventFilter
    | NameEntityDamagedEventFilter
    | GhostTypeEntityDamagedEventFilter
    | GhostNameEntityDamagedEventFilter
    | OriginalDamageAmountEntityDamagedEventFilter
    | FinalDamageAmountEntityDamagedEventFilter
    | DamageTypeEntityDamagedEventFilter
    | FinalHealthEntityDamagedEventFilter
    | OtherEntityDamagedEventFilter
  /**
   * Write form of {@link LuaEntityDamagedEventFilter}, where some properties allow additional values as input compared to the read form.
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityDamagedEventFilter.html Online documentation}
   */
  export type LuaEntityDamagedEventFilterWrite =
    | TypeEntityDamagedEventFilter
    | NameEntityDamagedEventFilter
    | GhostTypeEntityDamagedEventFilter
    | GhostNameEntityDamagedEventFilter
    | OriginalDamageAmountEntityDamagedEventFilterWrite
    | FinalDamageAmountEntityDamagedEventFilterWrite
    | DamageTypeEntityDamagedEventFilter
    | FinalHealthEntityDamagedEventFilterWrite
    | OtherEntityDamagedEventFilter
  /**
   * Common attributes to all variants of {@link LuaEntityDiedEventFilter}.
   */
  export interface BaseEntityDiedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
      | "force"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaEntityDiedEventFilter}.
   */
  export interface TypeEntityDiedEventFilter extends BaseEntityDiedEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaEntityDiedEventFilter}.
   */
  export interface NameEntityDiedEventFilter extends BaseEntityDiedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaEntityDiedEventFilter}.
   */
  export interface GhostTypeEntityDiedEventFilter extends BaseEntityDiedEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaEntityDiedEventFilter}.
   */
  export interface GhostNameEntityDiedEventFilter extends BaseEntityDiedEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * `"force"` variant of {@link LuaEntityDiedEventFilter}.
   */
  export interface ForceEntityDiedEventFilter extends BaseEntityDiedEventFilter {
    readonly filter: "force"
    /**
     * The entity force
     */
    readonly force: string
  }
  /**
   * Variants of {@link LuaEntityDiedEventFilter} with no additional attributes.
   */
  export interface OtherEntityDiedEventFilter extends BaseEntityDiedEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseEntityDiedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEntityDiedEventFilter}
   * - `"name"`: {@link NameEntityDiedEventFilter}
   * - `"ghost_type"`: {@link GhostTypeEntityDiedEventFilter}
   * - `"ghost_name"`: {@link GhostNameEntityDiedEventFilter}
   * - `"force"`: {@link ForceEntityDiedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityDiedEventFilter.html Online documentation}
   */
  export type LuaEntityDiedEventFilter =
    | TypeEntityDiedEventFilter
    | NameEntityDiedEventFilter
    | GhostTypeEntityDiedEventFilter
    | GhostNameEntityDiedEventFilter
    | ForceEntityDiedEventFilter
    | OtherEntityDiedEventFilter
  /**
   * Common attributes to all variants of {@link LuaEntityMarkedForUpgradeEventFilter}.
   */
  export interface BaseEntityMarkedForUpgradeEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaEntityMarkedForUpgradeEventFilter}.
   */
  export interface TypeEntityMarkedForUpgradeEventFilter extends BaseEntityMarkedForUpgradeEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaEntityMarkedForUpgradeEventFilter}.
   */
  export interface NameEntityMarkedForUpgradeEventFilter extends BaseEntityMarkedForUpgradeEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaEntityMarkedForUpgradeEventFilter}.
   */
  export interface GhostTypeEntityMarkedForUpgradeEventFilter extends BaseEntityMarkedForUpgradeEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaEntityMarkedForUpgradeEventFilter}.
   */
  export interface GhostNameEntityMarkedForUpgradeEventFilter extends BaseEntityMarkedForUpgradeEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaEntityMarkedForUpgradeEventFilter} with no additional attributes.
   */
  export interface OtherEntityMarkedForUpgradeEventFilter extends BaseEntityMarkedForUpgradeEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseEntityMarkedForUpgradeEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeEntityMarkedForUpgradeEventFilter}
   * - `"name"`: {@link NameEntityMarkedForUpgradeEventFilter}
   * - `"ghost_type"`: {@link GhostTypeEntityMarkedForUpgradeEventFilter}
   * - `"ghost_name"`: {@link GhostNameEntityMarkedForUpgradeEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaEntityMarkedForUpgradeEventFilter.html Online documentation}
   */
  export type LuaEntityMarkedForUpgradeEventFilter =
    | TypeEntityMarkedForUpgradeEventFilter
    | NameEntityMarkedForUpgradeEventFilter
    | GhostTypeEntityMarkedForUpgradeEventFilter
    | GhostNameEntityMarkedForUpgradeEventFilter
    | OtherEntityMarkedForUpgradeEventFilter
  /**
   * Common attributes to all variants of {@link LuaSegmentedUnitCreatedEventFilter}.
   */
  export interface BaseSegmentedUnitCreatedEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter: "name" | "cause"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"name"` variant of {@link LuaSegmentedUnitCreatedEventFilter}.
   */
  export interface NameSegmentedUnitCreatedEventFilter extends BaseSegmentedUnitCreatedEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"cause"` variant of {@link LuaSegmentedUnitCreatedEventFilter}.
   */
  export interface CauseSegmentedUnitCreatedEventFilter extends BaseSegmentedUnitCreatedEventFilter {
    readonly filter: "cause"
    /**
     * The cause of the event.
     */
    readonly cause: defines.segmented_unit_created_cause
  }
  /**
   * Base attributes: {@link BaseSegmentedUnitCreatedEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"name"`: {@link NameSegmentedUnitCreatedEventFilter}
   * - `"cause"`: {@link CauseSegmentedUnitCreatedEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaSegmentedUnitCreatedEventFilter.html Online documentation}
   */
  export type LuaSegmentedUnitCreatedEventFilter =
    NameSegmentedUnitCreatedEventFilter | CauseSegmentedUnitCreatedEventFilter
  /**
   * Common attributes to all variants of {@link LuaScriptRaisedDestroyEventFilter}.
   */
  export interface BaseScriptRaisedDestroyEventFilter {
    /**
     * The condition to filter on.
     */
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
      | "type"
      | "name"
      | "ghost_type"
      | "ghost_name"
    /**
     * How to combine this with the previous filter. Defaults to `"or"`. When evaluating the filters, `"and"` has higher precedence than `"or"`.
     */
    readonly mode?: "or" | "and"
    /**
     * Inverts the condition. Default is `false`.
     */
    readonly invert?: boolean
  }
  /**
   * `"type"` variant of {@link LuaScriptRaisedDestroyEventFilter}.
   */
  export interface TypeScriptRaisedDestroyEventFilter extends BaseScriptRaisedDestroyEventFilter {
    readonly filter: "type"
    /**
     * The prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"name"` variant of {@link LuaScriptRaisedDestroyEventFilter}.
   */
  export interface NameScriptRaisedDestroyEventFilter extends BaseScriptRaisedDestroyEventFilter {
    readonly filter: "name"
    /**
     * The prototype name
     */
    readonly name: string
  }
  /**
   * `"ghost_type"` variant of {@link LuaScriptRaisedDestroyEventFilter}.
   */
  export interface GhostTypeScriptRaisedDestroyEventFilter extends BaseScriptRaisedDestroyEventFilter {
    readonly filter: "ghost_type"
    /**
     * The ghost prototype type
     */
    readonly type: EntityType
  }
  /**
   * `"ghost_name"` variant of {@link LuaScriptRaisedDestroyEventFilter}.
   */
  export interface GhostNameScriptRaisedDestroyEventFilter extends BaseScriptRaisedDestroyEventFilter {
    readonly filter: "ghost_name"
    /**
     * The ghost prototype name
     */
    readonly name: string
  }
  /**
   * Variants of {@link LuaScriptRaisedDestroyEventFilter} with no additional attributes.
   */
  export interface OtherScriptRaisedDestroyEventFilter extends BaseScriptRaisedDestroyEventFilter {
    readonly filter:
      | "ghost"
      | "rail"
      | "rail-signal"
      | "rolling-stock"
      | "robot-with-logistics-interface"
      | "vehicle"
      | "turret"
      | "crafting-machine"
      | "wall-connectable"
      | "transport-belt-connectable"
      | "circuit-network-connectable"
  }
  /**
   * Base attributes: {@link BaseScriptRaisedDestroyEventFilter}
   *
   * Other attributes may be specified depending on `filter`:
   * - `"type"`: {@link TypeScriptRaisedDestroyEventFilter}
   * - `"name"`: {@link NameScriptRaisedDestroyEventFilter}
   * - `"ghost_type"`: {@link GhostTypeScriptRaisedDestroyEventFilter}
   * - `"ghost_name"`: {@link GhostNameScriptRaisedDestroyEventFilter}
   * @see {@link https://lua-api.factorio.com/2.1.28/concepts/LuaScriptRaisedDestroyEventFilter.html Online documentation}
   */
  export type LuaScriptRaisedDestroyEventFilter =
    | TypeScriptRaisedDestroyEventFilter
    | NameScriptRaisedDestroyEventFilter
    | GhostTypeScriptRaisedDestroyEventFilter
    | GhostNameScriptRaisedDestroyEventFilter
    | OtherScriptRaisedDestroyEventFilter
  export type StyleValuesArray =
    [topBottom: int32, leftRight: int32] | [top: int32, right: int32, bottom: int32, left: int32]
  export type SizeArray = [width: int32, height: int32]
  export type EventTypeOf<T extends LuaEventType> = T extends string | LuaCustomInputPrototype
    ? CustomInputEvent
    : T extends EventId<infer E, any>
      ? E
      : T extends LuaCustomEventPrototype
        ? EventData
        : never
}
