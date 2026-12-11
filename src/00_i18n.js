/* ============================================================
   JIZURA — i18n: 中日双语国际化词典与语言管理
   ============================================================ */
(() => {
'use strict';
const J = (window.J = window.J || {});

const DICT = {
  zh: {
    inspector_no_decor: '清空装饰',
    inspector_auto: '↺ 当前维度自动推荐',
    // 顶部栏
    brand_tag: '文字PV动力学引擎',
    song_title_ph: '歌曲名称（显示于标题卡与HUD）',
    song_artist_ph: '歌手 / 创作者',
    mode_easy: '极简',
    mode_easy_title: '以一键生成为主的清爽界面',
    mode_pro: '详细',
    mode_pro_title: '展开全部详细调节参数',
    btn_open: '打开',
    btn_open_title: '读取已保存的工程文件 (.json)',
    btn_save: '保存',
    btn_save_title: '将当前工程保存为 .json',
    btn_new_project: '➕ 新建',
    btn_new_project_title: '新建全新文字PV工程',
    new_proj_title: '新建文字PV工程',
    new_proj_id_label: '工程标识 ID (仅限英文数字与下划线，作为文件夹名):',
    new_proj_name_label: '歌曲名称:',
    new_proj_artist_label: '歌手 / 创作者:',
    btn_ae: '导出AE脚本',
    btn_ae_title: '导出供 After Effects 面板还原工程的结构数据',

    // 左侧：歌词与节奏
    sec_lyrics: '歌词文本',
    btn_syntax: '语法标记',
    btn_sample_zh: '中文示例',
    btn_sample_ja: '日文示例',
    btn_smart_phrases: '✨ 智能节拍分句',
    btn_smart_phrases_title: '根据音乐BPM节拍或乐句强拍点自动分句并生成时间模版',
    lyrics_ph: '歌词（一行为一个分句/镜头）',
    syntax_1: '一行为一个分句。空行会自动保留短暂间隔',
    syntax_2: '夜空中最亮的星/是否听清 … 用 / 明确划分镜头切片',
    syntax_3: '*重点词* … 强调（更大、更强视觉冲击力）',
    syntax_4: '行末加 ! … 触发白闪与震颤冲屏',
    syntax_5: '歌词|注解小字 … 注解布局的小字文本',
    syntax_6: '[01:23.45]歌词 … 兼容标准 LRC 时间戳',
    syntax_7: '# 开头的行 … 注释（忽略不显示）',

    sec_audio: '音乐与节奏卡点',
    audio_empty: '未加载音乐（导入音乐后将自动检测BPM强拍并卡点）',
    btn_load_audio: '导入音频',
    btn_load_audio_title: '支持 mp3 / wav / m4a / ogg / flac 等格式',
    btn_tap: '🎤 歌词逐句打点',
    btn_tap_title: '已有现成歌词时使用：随音乐播放按空格给每句歌词标记起点，自动前进到下一句',
    btn_tap_freestyle: '⚡ 空白节拍打点',
    btn_tap_freestyle_title: '无歌词纯卡点：闭眼听歌按空格划分节奏分镜，打点完成后可【一键批量填入歌词】',
    btn_batch_lyrics: '📝 批量填词',
    btn_batch_lyrics_title: '将完整歌词文本一键粘贴并自动匹配到打好的时间点',
    batch_dialog_title: '📝 批量匹配与填入歌词',
    batch_dialog_desc: '将整篇歌词文本一次性粘贴到下方，系统将自动把歌词按顺序匹配到打好的时间点上（无需一条条手动填词）：',
    batch_dialog_ph: '在此直接粘贴整篇歌词（每行一句，自动对齐刚刚打好的时间点）…',
    batch_dialog_apply: '🚀 确认填入并生成',
    batch_dialog_cancel: '取消',
    batch_dialog_preview: '对齐预览:',
    btn_sync_lrc: '🔄 同步LRC到歌词框',
    btn_sync_lrc_title: '将当前精准秒数时间戳以标准 [分:秒] 标签格式写回左侧歌词框',
    active_target_hud: '🎯 目标操作句',
    target_line_prev: '上一句 (Q)',
    target_line_next: '下一句 (W)',
    auto_step_label: 'S后跳下句',
    btn_stamp_s_title: '将当前播放头设为目标句起点 (快捷键 S)',
    btn_stamp_e_title: '将当前播放头设为目标句终点 (快捷键 E)',
    bpm_label: 'BPM',
    bpm_ph: '自动检测',
    offset_label: '起始延时(秒)',
    line_scale_label: '单句时长倍率',
    snap_label: '吸附到节拍',
    btn_reset_times: '清除手动时间',
    tap_hint: '跟随音乐节奏，在每句歌词开始的瞬间按下 <span class="kbd">空格键 (Space)</span> 或下方 TAP 按钮。',
    tap_next: '下一句: ',
    btn_tap_stop: '完成并结束',
    tap_undo: '↶ 撤销上一句 (Backspace)',
    tap_undo_title: '退回上一句重新打点并自动回退音频缓冲',
    tap_countin: '预备拍',
    tap_speed_label: '打点倍速:',
    btn_tap_from: '从该句开始打点',
    time_start_tip: '开始（秒）',
    time_end_tip: '结束（秒）·留空自动衔接',
    time_to: '至',
    stamp_start_tip: '将当前播放头设为目标句起点 (快捷键 S)',
    stamp_end_tip: '将当前播放头设为目标句终点 (快捷键 E)',
    toast_tap_undone: '已回退到上一句，音频已倒带缓冲，请继续打点',
    syntax_8: '[00:01.00-00:04.50]歌词 … 指定独立起止区间（支持静止留白）',

    sec_lines: '分句与镜头列表',
    time_manual_tip: '开始（秒）・手动设定',
    time_auto_tip: '开始（秒）・自动计算',
    opt_auto_layout: '自动布局',
    btn_dice_tip: '重新生成该行',
    btn_lock_tip: '锁定该行构图与动效',

    // 中间：播放与舞台
    btn_play: '播放',
    btn_pause: '暂停',
    btn_loop: '循环',
    btn_prev_tip: '返回上一套方案',
    btn_next_tip: '前进到下一套方案',
    btn_shuffle: '重组镜头',
    btn_shuffle_title: '保持当前风格，重新打乱排版与动画组合（锁定的行保持不变）',
    btn_shuffle_current: '🎲 重组当前镜头',
    btn_shuffle_current_tip: '仅重组当前选中镜头/句的手法（快捷键 D）',
    btn_shuffle_all: '🔀 重组全片',
    btn_shuffle_all_tip: '保持当前全局风格，重新打乱所有未锁定的镜头',
    btn_omakase: '⚡ 一键生成',
    btn_omakase_title: '全量重新生成：视觉风格、氛围、运镜与配色（快捷键 Shift+R）',
    btn_omakase_safeguard_title: '全量重新生成：视觉风格、氛围、运镜与配色（快捷键 Shift+R）',
    btn_omakase_warning: '💡 请按 Shift+R 执行全量一键生成，或点击右侧面板按钮',
    toast_shuffled_current: '🎯 已重组第 {line} 句（镜头 #{cut}）',
    toast_shuffled_all: '🔀 已重组全片 {total} 个镜头（{locked} 个锁定镜头保持不变）',
    toast_undo_timing: '↶ [时间微调撤销] 已还原歌词时间点 (Ctrl+Z)',
    toast_redo_timing: '↷ [时间微调重做] 已恢复歌词时间点 (Ctrl+Y)',
    toast_undo_look: '↶ [视觉方案回退] 已还原上一个视觉方案 (Ctrl+Z)',
    toast_redo_look: '↷ [视觉方案前进] 已前进到下一个视觉方案 (Ctrl+Y)',
    toast_applied_tech: '已应用【{dim} · {name}】到第 {line} 句',
    toast_locked_line: '🔒 已锁定第 {line} 句构图与动效（全片重组将保持不变）',
    toast_unlocked_line: '🔓 已解锁第 {line} 句',
    lock_state_locked: '🔒 已锁定',
    lock_state_unlocked: '🔓 未锁定',
    btn_lock_current_tip: '锁定/解锁当前镜头手法与参数',
    popover_search_ph: '搜索手法关键字 (拼音/汉字/英文)…',
    popover_cat_all: '全部',
    popover_auto_default: '↺ 自动推荐 (跟随全片风格)',
    popover_close: '关闭 (Esc)',
    popover_active_badge: '已应用',
    popover_inspect_cut: '第 {line} 句 · 镜头 #{cut}',
    no_cut_at_time: '当前播放时刻暂无镜头',
    chip_layout: '构图',
    chip_enter: '入场',
    chip_hold: '驻留',
    chip_exit: '退场',
    chip_decor: '装饰',
    chip_treat: '质感',
    chip_bg: '背景',
    chip_cam: '运镜',
    chip_none_val: '无 / 点选',
    chip_default_val: '默认',
    cat_layout_basic: '基础版式',
    cat_layout_graphic: '几何图形',
    cat_layout_3d: '空间与3D',
    cat_layout_digital: '界面数字',
    cat_layout_glitch: '故障潮流',
    cat_enter_basic: '基础硬切',
    cat_enter_type: '字符书写',
    cat_enter_elastic: '弹性物理',
    cat_enter_3d: '3D变换',
    cat_enter_glitch: '故障光效',
    cat_hold_drift: '基础微动',
    cat_hold_beat: '音乐律动',
    cat_hold_orbit: '旋转波纹',
    cat_hold_light: '流光色彩',
    cat_hold_glitch: '故障残影',
    cat_exit_basic: '基础擦除',
    cat_exit_line: '字符折线',
    cat_exit_physics: '动力坠落',
    cat_exit_3d: '空间收缩',
    cat_exit_dissolve: '消融故障',
    cat_cam_push: '景深推拉',
    cat_cam_pan: '摇移平移',
    cat_cam_beat: '节奏冲击',
    cat_cam_action: '旋转手持',
    cat_treat_outline: '描边轮廓',
    cat_treat_3d: '立体阴影',
    cat_treat_light: '发光渐变',
    cat_treat_pattern: '纹理排线',
    cat_treat_style: '样式标注',
    cat_bg_simple: '极简分割',
    cat_bg_atmosphere: '光影氛围',
    cat_bg_grid: '网格纹理',
    cat_bg_anime: '动漫速度',
    cat_bg_retro: '故障复古',
    cat_decor_hud: 'UI/HUD仪表',
    cat_decor_geo: '几何符号',
    cat_decor_action: '速度动态',
    cat_decor_frame: '边框角标',
    cat_decor_glitch: '故障噪点',

    // 右侧极简模式
    omakase_big: '一键生成 (Shift+R)',
    omakase_desc: '重新生成未锁定镜头的风格、氛围、配色与构图；清除其手动指定，锁定镜头保持不变。键盘按 <span class="kbd">Shift+R</span> 亦可触发。',
    btn_prev2: '◀ 上一方案',
    btn_next2: '下一方案 ▶',
    easy_now_title: '当前配置',
    easy_tweak_title: '局部微调',
    btn_e_style: '换风格',
    btn_e_style_title: '仅更换全局视觉风格',
    btn_e_palette: '换配色',
    btn_e_palette_title: '仅随机重掷点缀色与色散色彩',
    btn_e_mood: '换氛围',
    btn_e_mood_title: '仅更换运动力度、故障率与表现手法',
    btn_e_cut: '换构图',
    btn_e_cut_title: '仅重新编排排版与出入场组合',
    easy_export_title: '快速导出',
    aspect_label: '画面比例',
    res_label: '分辨率',
    fps_label: '帧率 (FPS)',
    btn_mp4: '导出 MP4 视频',
    btn_cancel_export: '取消导出',

    // 右侧详细标签页
    tab_style: '视觉风格',
    tab_fx: '动效调优',
    tab_tech: '表现手法',
    tab_out: '渲染导出',

    // 风格选项卡
    font_roles_title: '核心字体指定',
    font_role_display: '核心大标题',
    font_role_serif: '宋体 / 衬线体',
    font_role_body: '正文与注脚小字',
    font_opt_default: '跟随风格默认',
    local_font_ph: '本地电脑字体名（如：思源黑体、微软雅黑、站酷快乐体）',
    btn_add_font: '添加字体',
    btn_load_font_file: '上传字体文件 (.ttf / .otf / .woff2)',
    accent_override_title: '自定义点缀色与色散通道',
    accent_override: '自定义色彩覆盖',
    accent_override_sub: '应用于全片分镜，自动根据背景明度矫正高可读性',
    btn_rand_palette: '随机互补配色',
    base_color_override_title: '自定义背景底色与文字主色',
    base_color_override: '自定义主背景与文字色',
    color_bg: '背景',
    color_fg: '文字',
    color_sub: '辅助',
    color_accent: '主点缀色 (Accent)',
    color_ghostA: '色散通道A (高光偏色)',
    color_ghostB: '色散通道B (阴影偏色)',

    // 动效选项卡
    slider_motion: '运动幅度',
    slider_glitch: '故障强度',
    slider_chroma: '色散偏离',
    slider_decor: '装饰密度',
    slider_density: '镜头节奏',
    slider_texture: '胶片/纸质',
    fx_flash_label: '冲击白闪',
    fx_koma_label: '手绘抽帧',
    koma_full: '全帧率流畅 (跟随输出FPS)',
    koma_12: '一拍二 (12格/秒・日漫定格感)',
    koma_8: '一拍三 (8格/秒・强定格感)',
    hud_label: 'HUD信息视窗',
    hud_auto: '由风格决定',
    hud_on: '始终开启',
    hud_off: '关闭隐藏',
    seed_label: '随机种子',
    btn_new_seed: '新种子',
    seed_note: '相同种子将保证镜头构图 100% 确定性重现。行级别的重新生成与锁定可在左侧列表配置。',

    // 手法选项卡 (356)
    tech_filter_ph: '按名称搜索过滤表现手法',
    btn_all_on: '全部开启',
    btn_all_off: '全部关闭',
    btn_invert: '反选',

    // 导出选项卡
    quality_label: '画质码率',
    quality_std: '标准',
    quality_high: '高品质 (推荐)',
    quality_max: '超高纯净',
    out_audio_label: '将音乐音轨封装进视频',
    btn_png_zip: '导出 PNG 序列帧 (ZIP)',
    btn_pnga_zip: '导出透明通道 PNG 序列帧 (ZIP・用于覆层合成)',
    codec_note: '基于浏览器内置 WebCodecs 显卡硬件加速直接导出，速度极快（推荐使用 Chrome 或 Edge）。',

    // 提示信息
    toast_copied: '已复制到剪贴板',
    toast_saved: '工程文件已成功下载保存',
    toast_ae_exported: 'AE 配置文件已成功导出',
    loading_fonts: '正在预加载字形数据…',
    encoding_audio: '正在编码封装音频轨道…',
    export_complete: '导出完毕！',
    export_cancelled: '已取消导出',
  },

  ja: {
    inspector_no_decor: '装飾をクリア',
    inspector_auto: '↺ この項目を自動選択',
    brand_tag: 'lyric motion engine',
    song_title_ph: '曲名（タイトルカード・HUDに表示）',
    song_artist_ph: 'アーティスト',
    mode_easy: 'かんたん',
    mode_easy_title: 'おまかせボタン中心のシンプルな画面',
    mode_pro: '詳細',
    mode_pro_title: 'すべての設定を表示',
    btn_open: '開く',
    btn_open_title: '保存したプロジェクト(.json)を開く',
    btn_save: '保存',
    btn_save_title: 'プロジェクトを .json で保存',
    btn_new_project: '➕ 新規',
    btn_new_project_title: '新しい文字PVプロジェクトを作成',
    new_proj_title: '新規文字PVプロジェクト',
    new_proj_id_label: 'プロジェクトID (半角英数・アンダースコア、フォルダ名になります):',
    new_proj_name_label: '曲名:',
    new_proj_artist_label: 'アーティスト / 制作者:',
    btn_ae: 'AE用に書き出し',
    btn_ae_title: 'After Effects パネル用の構成データを書き出す',

    sec_lyrics: '歌詞',
    btn_syntax: '記法',
    btn_sample_zh: '中国語サンプル',
    btn_sample_ja: '日本語サンプル',
    btn_smart_phrases: '✨ ビート自動分句',
    btn_smart_phrases_title: 'BPMやダウンビートに合わせて歌詞フレーズを自動配置',
    lyrics_ph: '歌詞（1行 = 1フレーズ）',
    syntax_1: '1行が1フレーズ。空行は少し間を空けます',
    syntax_2: '夜明けの色を/覚えてる … / でカットの切れ目を指定',
    syntax_3: '*透明* … 強調（大きく・インパクト寄りの演出）',
    syntax_4: '行末の ! … フラッシュと揺れを入れる',
    syntax_5: '歌詞|ruby or note … 注釈レイアウトの小さな文字',
    syntax_6: '[01:23.45]歌詞 … LRC のタイムスタンプをそのまま使用',
    syntax_7: '# で始まる行 … コメント（無視）',

    sec_audio: '曲とタイミング',
    audio_empty: '曲なし（読み込むと拍を検出してカットを合わせます）',
    btn_load_audio: '曲を読み込む',
    btn_load_audio_title: 'mp3 / wav / m4a / ogg / flac など',
    btn_tap: '🎤 歌詞ステップ同期',
    btn_tap_title: '歌詞がある場合：曲に合わせてスペースキーで各行の開始点を記録し、次行へ自動移動',
    btn_tap_freestyle: '⚡ 空白ビート打点',
    btn_tap_freestyle_title: '歌詞なしで刻む：曲のノリでスペースキーを押して区切り、後から【歌詞一括流し込み】が可能',
    btn_batch_lyrics: '📝 歌詞一括流し込み',
    btn_batch_lyrics_title: '打点したタイミングに歌詞テキストを一括で割り当てます',
    batch_dialog_title: '📝 歌詞の一括マッチング流し込み',
    batch_dialog_desc: '歌詞テキストを貼り付けると、記録したタイミングに1行ずつ自動で割り当てます（手動で1行ずつ入力不要）：',
    batch_dialog_ph: 'ここに歌詞を丸ごと貼り付けてください（1行1フレーズ）…',
    batch_dialog_apply: '🚀 適用して生成',
    batch_dialog_cancel: 'キャンセル',
    batch_dialog_preview: '割り当てプレビュー:',
    btn_sync_lrc: '🔄 LRCを歌詞枠に同期',
    btn_sync_lrc_title: '現在の正確な秒数タイムスタンプをLRC形式で左の歌詞枠に反映',
    active_target_hud: '🎯 編集対象行',
    target_line_prev: '前の行 (Q)',
    target_line_next: '次の行 (W)',
    auto_step_label: 'S打点後に次行へ自動進行',
    btn_stamp_s_title: '現在の再生位置を対象行の開始点にする (S)',
    btn_stamp_e_title: '現在の再生位置を対象行の終了点にする (E)',
    bpm_label: 'BPM',
    bpm_ph: '自動',
    offset_label: '開始(秒)',
    line_scale_label: '行の長さ',
    snap_label: '拍にスナップ',
    btn_reset_times: '手動タイミングを消す',
    tap_hint: '曲に合わせて、各行が始まる瞬間に <span class="kbd">Space</span> かボタンを押してください。',
    tap_next: '次: ',
    btn_tap_stop: '終了する',
    tap_undo: '↶ やり直す (Backspace)',
    tap_undo_title: '前の行に戻って曲を巻き戻す',
    tap_countin: '予備拍',
    tap_speed_label: 'タップ速度:',
    btn_tap_from: 'この行からタップ同期',
    time_start_tip: '開始（秒）',
    time_end_tip: '終了（秒）・空欄で自動',
    time_to: '〜',
    stamp_start_tip: '現在の再生位置を対象行の開始点にする (S)',
    stamp_end_tip: '現在の再生位置を対象行の終了点にする (E)',
    toast_tap_undone: '前の行に戻りました。タップを続けてください',
    syntax_8: '[00:01.00-00:04.50]歌詞 … 開始・終了時間を指定（空白区間対応）',

    sec_lines: '行とカット',
    time_manual_tip: '開始（秒）・手動',
    time_auto_tip: '開始（秒）・自動',
    opt_auto_layout: '自動',
    btn_dice_tip: 'この行を再抽選',
    btn_lock_tip: 'この行の構成をロック',

    btn_play: '再生',
    btn_pause: '一時停止',
    btn_loop: 'ループ',
    btn_prev_tip: '前の案に戻る',
    btn_next_tip: '次の案へ進む',
    btn_shuffle: 'シャッフル',
    btn_shuffle_title: '設定はそのままで構成だけ再抽選（ロックした行は維持）',
    btn_shuffle_current: '🎲 現在のカットを再構成',
    btn_shuffle_current_tip: '選択中のカット/行の演出のみを再構成します（キー D）',
    btn_shuffle_all: '🔀 全編を再構成',
    btn_shuffle_all_tip: '現在のスタイルを維持し、ロックされていない全カットを再構成します',
    btn_omakase: '⚡ おまかせ生成',
    btn_omakase_title: 'スタイル・雰囲気・演出・配色をまるごと再生成（Shift+R）',
    btn_omakase_safeguard_title: 'スタイル・雰囲気・演出・配色をまるごと再生成（Shift+R）',
    btn_omakase_warning: '💡 Shift+R で全編一括生成を実行します',
    toast_shuffled_current: '🎯 第 {line} 行（カット #{cut}）を再構成しました',
    toast_shuffled_all: '🔀 全 {total} カットを再構成（{locked} カットはロック維持）',
    toast_undo_timing: '↶ [タイミング取消] 歌詞のタイミングを復元しました (Ctrl+Z)',
    toast_redo_timing: '↷ [タイミングやり直し] 歌詞のタイミングを復元しました (Ctrl+Y)',
    toast_undo_look: '↶ [ビジュアル復元] 直前のビジュアル案に戻しました (Ctrl+Z)',
    toast_redo_look: '↷ [ビジュアル進む] 次のビジュアル案に進みました (Ctrl+Y)',
    toast_applied_tech: '第 {line} 行に【{dim} · {name}】を適用しました',
    toast_locked_line: '🔒 第 {line} 行の構成と演出をロックしました（再構成でも維持）',
    toast_unlocked_line: '🔓 第 {line} 行のロックを解除しました',
    lock_state_locked: '🔒 ロック中',
    lock_state_unlocked: '🔓 ロック解除',
    btn_lock_current_tip: 'このカットの演出とパラメータを固定/解除',
    popover_search_ph: '手法キーワード検索 (英語/日本語)…',
    popover_cat_all: 'すべて',
    popover_auto_default: '↺ 自動推薦 (スタイル準拠)',
    popover_close: '閉じる (Esc)',
    popover_active_badge: '適用中',
    popover_inspect_cut: '第 {line} 行 · カット #{cut}',
    no_cut_at_time: 'この位置にカットはありません',
    chip_layout: 'レイアウト',
    chip_enter: '登場',
    chip_hold: '保持',
    chip_exit: '退場',
    chip_decor: '装飾',
    chip_treat: '加工',
    chip_bg: '背景',
    chip_cam: 'カメラ',
    chip_none_val: 'なし / 選択',
    chip_default_val: '既定',
    cat_layout_basic: '基本レイアウト',
    cat_layout_graphic: '幾何学・図形',
    cat_layout_3d: '空間・3D',
    cat_layout_digital: 'デジタル・UI',
    cat_layout_glitch: 'グリッチ・トレンド',
    cat_enter_basic: '基本・カット',
    cat_enter_type: 'タイポ・筆跡',
    cat_enter_elastic: '弾性・物理',
    cat_enter_3d: '3D・変形',
    cat_enter_glitch: 'グリッチ・発光',
    cat_hold_drift: '微動・浮遊',
    cat_hold_beat: 'ビート・リズム',
    cat_hold_orbit: '回転・ウェーブ',
    cat_hold_light: '発光・カラー',
    cat_hold_glitch: 'グリッチ・残像',
    cat_exit_basic: '基本・消去',
    cat_exit_line: 'タイポ・ライン',
    cat_exit_physics: '重力・落下',
    cat_exit_3d: '空間・収縮',
    cat_exit_dissolve: '消滅・グリッチ',
    cat_cam_push: 'ズーム・ドリー',
    cat_cam_pan: 'パン・ティルト',
    cat_cam_beat: 'ビート・衝撃',
    cat_cam_action: '回転・手ブレ',
    cat_treat_outline: '輪郭・アウトライン',
    cat_treat_3d: '立体・影',
    cat_treat_light: '発光・グラデーション',
    cat_treat_pattern: 'パターン・網点',
    cat_treat_style: '強調・装飾',
    cat_bg_simple: 'シンプル・分割',
    cat_bg_atmosphere: '光・パーティクル',
    cat_bg_grid: 'グリッド・パターン',
    cat_bg_anime: 'アニメ・集中線',
    cat_bg_retro: 'レトロ・サイバー',
    cat_decor_hud: 'HUD・UI',
    cat_decor_geo: '幾何記号',
    cat_decor_action: 'モーション・漫符',
    cat_decor_frame: 'フレーム・枠',
    cat_decor_glitch: 'グリッチ・ノイズ',

    omakase_big: 'おまかせで作る',
    omakase_desc: '未ロックのカットを全体生成し、手動指定をリセットします。ロックしたカットは保持されます。キーボードの <span class="kbd">Shift+R</span> でも実行できます。',
    btn_prev2: '◀ 前の案',
    btn_next2: '次の案 ▶',
    easy_now_title: 'いまの案',
    easy_tweak_title: 'ここだけ変える',
    btn_e_style: 'スタイル',
    btn_e_style_title: 'スタイルだけ別のものに',
    btn_e_palette: '配色',
    btn_e_palette_title: 'アクセント・ズレ色A/Bをランダムに',
    btn_e_mood: '雰囲気',
    btn_e_mood_title: '動き・グリッチ・使う手法の雰囲気だけ',
    btn_e_cut: '構成',
    btn_e_cut_title: 'レイアウトと動きの組み合わせだけ',
    easy_export_title: '書き出し',
    aspect_label: '画面比',
    res_label: '解像度',
    fps_label: 'fps',
    btn_mp4: 'MP4 を書き出す',
    btn_cancel_export: '中止',

    tab_style: 'スタイル',
    tab_fx: '演出',
    tab_tech: '手法',
    tab_out: '書き出し',

    font_roles_title: 'フォントの役割',
    font_role_display: '見出し',
    font_role_serif: '明朝枠',
    font_role_body: '小さな文字',
    font_opt_default: 'スタイルの既定',
    local_font_ph: 'PCのフォント名（例: 游明朝、Noto Sans SC）',
    btn_add_font: '追加',
    btn_load_font_file: 'フォントファイル（.ttf/.otf）',
    accent_override_title: 'アクセント色の上書き',
    accent_override: '自分の色で上書き',
    accent_override_sub: '全シーンに適用。背景に合わせて明るさを自動調整します',
    btn_rand_palette: 'ランダムに配色',
    base_color_override_title: 'ベース色の上書き',
    base_color_override: 'メインの背景と文字を自分の色にする',
    color_bg: '背景',
    color_fg: '文字',
    color_sub: '補助',
    color_accent: 'アクセント',
    color_ghostA: 'ズレ色A',
    color_ghostB: 'ズレ色B',

    slider_motion: '動きの強さ',
    slider_glitch: 'グリッチ',
    slider_chroma: '色ズレ',
    slider_decor: '装飾の量',
    slider_density: 'カット細かさ',
    slider_texture: '質感',
    fx_flash_label: 'フラッシュ',
    fx_koma_label: 'コマ打ち',
    koma_full: 'フル（出力fpsのまま）',
    koma_12: '2コマ打ち（12枚/秒）',
    koma_8: '3コマ打ち（8枚/秒）',
    hud_label: 'HUD',
    hud_auto: 'スタイル次第',
    hud_on: '常に表示',
    hud_off: '表示しない',
    seed_label: 'シード',
    btn_new_seed: '新しいシード',
    seed_note: '同じシードなら同じ構成になります。行ごとの「再抽選」「ロック」は左の行リストから。',

    tech_filter_ph: '手法を名前で絞り込み',
    btn_all_on: 'すべてON',
    btn_all_off: 'すべてOFF',
    btn_invert: '反転',

    quality_label: '画質',
    quality_std: '標準',
    quality_high: '高',
    quality_max: '最高',
    out_audio_label: '曲を動画に含める',
    btn_png_zip: '連番PNG（ZIP）',
    btn_pnga_zip: '透過PNG（ZIP・背景なし）',
    codec_note: '書き出しはこのブラウザの中で行われます（Chrome / Edge 推奨）。',

    toast_copied: 'クリップボードにコピーしました',
    toast_saved: 'プロジェクトを保存しました',
    toast_ae_exported: 'AE構成データを書き出しました',
    loading_fonts: 'フォントを読み込み中…',
    encoding_audio: '音声をエンコード中…',
    export_complete: '完了',
    export_cancelled: 'キャンセルしました',
  }
};

let currentLang = 'zh';
try {
  const saved = localStorage.getItem('jizura_lang');
  if (saved === 'ja' || saved === 'zh') currentLang = saved;
} catch (e) {}

J.getLang = () => currentLang;

J.t = (key, fallback) => {
  const lang = currentLang;
  if (DICT[lang] && DICT[lang][key] !== undefined) return DICT[lang][key];
  if (DICT.zh && DICT.zh[key] !== undefined) return DICT.zh[key];
  if (DICT.ja && DICT.ja[key] !== undefined) return DICT.ja[key];
  return fallback !== undefined ? fallback : key;
};

J.setLang = (lang) => {
  if (lang !== 'zh' && lang !== 'ja') return;
  currentLang = lang;
  try { localStorage.setItem('jizura_lang', lang); } catch (e) {}
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'ja';
  if (window.dispatchEvent) {
    window.dispatchEvent(new CustomEvent('jizura:langchange', { detail: { lang } }));
  }
};

// 中文示例歌词与日文示例歌词
J.SAMPLE_LYRICS_ZH = `夜空中最亮的星 / 是否听清
那仰望的人 / 心底的孤独和叹息
我祈祷拥有一颗 / *透明*的心灵
和会流泪的眼睛!`;

J.SAMPLE_LYRICS_JA = `夜明けの色を/覚えてる
ほどけた声が遠くで鳴った
ねえ、まだ間に合うかな
*透明*なままじゃ終われない!`;


J.TECH_NAMES = {
  "layout": {
    "center": {
      "zh": "居中排版",
      "ja": "中央"
    },
    "mixed": {
      "zh": "错落混排",
      "ja": "大小ミックス"
    },
    "vcols": {
      "zh": "垂直竖排",
      "ja": "縦書き"
    },
    "marquee": {
      "zh": "跑马灯横幅",
      "ja": "流れる帯"
    },
    "tile": {
      "zh": "满屏矩阵平铺",
      "ja": "敷き詰め"
    },
    "scatter": {
      "zh": "随机散落",
      "ja": "散らし"
    },
    "ring": {
      "zh": "圆周环抱",
      "ja": "円環"
    },
    "wave": {
      "zh": "正弦波浪轨迹",
      "ja": "波の軌跡"
    },
    "huge": {
      "zh": "冲屏特写巨字",
      "ja": "画面突き抜け"
    },
    "labels": {
      "zh": "标签贴纸堆叠",
      "ja": "ラベル貼り"
    },
    "condensed": {
      "zh": "纵向紧凑压缩",
      "ja": "縦長圧縮"
    },
    "gloss": {
      "zh": "词条注脚小字",
      "ja": "注釈"
    },
    "type": {
      "zh": "打字机展开",
      "ja": "タイプ"
    },
    "diag": {
      "zh": "斜向倾斜横幅",
      "ja": "斜め帯"
    },
    "circle": {
      "zh": "透视圆窗遮罩",
      "ja": "円窓"
    },
    "stack": {
      "zh": "动态残影层叠",
      "ja": "残像スタック"
    },
    "pill": {
      "zh": "胶囊药丸视窗",
      "ja": "カプセル"
    },
    "lowerThird": {
      "zh": "底部字幕条",
      "ja": "下部テロップ"
    },
    "corners": {
      "zh": "对角构图",
      "ja": "対角配置"
    },
    "staircase": {
      "zh": "阶梯拾级",
      "ja": "階段"
    },
    "zigzag": {
      "zh": "之字错位走位",
      "ja": "ジグザグ"
    },
    "arcTop": {
      "zh": "彩虹拱弧",
      "ja": "虹の弧"
    },
    "spiral": {
      "zh": "向心螺旋",
      "ja": "螺旋"
    },
    "gridCells": {
      "zh": "九宫格阵列",
      "ja": "升目"
    },
    "dropCap": {
      "zh": "首字巨化强调",
      "ja": "大きな頭文字"
    },
    "justified": {
      "zh": "齐头齐尾版面",
      "ja": "版面"
    },
    "frameBox": {
      "zh": "画框封边",
      "ja": "額縁"
    },
    "bubble": {
      "zh": "对话气泡框",
      "ja": "吹き出し"
    },
    "subtitleBar": {
      "zh": "经典字幕底栏",
      "ja": "字幕帯"
    },
    "ticker": {
      "zh": "走字资讯条",
      "ja": "ティッカー"
    },
    "splitScreen": {
      "zh": "双分屏对比",
      "ja": "二分割"
    },
    "mirror": {
      "zh": "上下镜像倒影",
      "ja": "鏡像"
    },
    "sideways": {
      "zh": "90度倒置横排",
      "ja": "縦倒し"
    },
    "edgeFrame": {
      "zh": "外周全环边框",
      "ja": "外周"
    },
    "perspective": {
      "zh": "Z轴空间纵深",
      "ja": "奥行き"
    },
    "hanko": {
      "zh": "朱红印章落款",
      "ja": "落款"
    },
    "genkou": {
      "zh": "原稿格子稿纸",
      "ja": "原稿用紙"
    },
    "panels": {
      "zh": "漫画分镜切格",
      "ja": "コマ割り"
    },
    "filmstrip": {
      "zh": "电影胶卷底片",
      "ja": "フィルム"
    },
    "quote": {
      "zh": "双引号引用",
      "ja": "引用"
    },
    "ruler": {
      "zh": "工程尺寸度量线",
      "ja": "寸法線"
    },
    "searchBar": {
      "zh": "搜索框输入界面",
      "ja": "検索窓"
    },
    "chat": {
      "zh": "聊天通讯气泡",
      "ja": "チャット"
    },
    "notification": {
      "zh": "系统通知推送卡片",
      "ja": "通知"
    },
    "ticket": {
      "zh": "票券打孔副券",
      "ja": "チケット"
    },
    "rain": {
      "zh": "字符数码雨",
      "ja": "文字の雨"
    },
    "hanging": {
      "zh": "悬挂垂落吊绳",
      "ja": "吊り下げ"
    },
    "orbit": {
      "zh": "环形轨道公转",
      "ja": "周回"
    },
    "tunnel": {
      "zh": "空间透视隧道",
      "ja": "トンネル"
    },
    "wordCloud": {
      "zh": "多维词云矩阵",
      "ja": "ワードクラウド"
    },
    "bounceLine": {
      "zh": "弹性折线蹦跳",
      "ja": "跳ねる"
    },
    "elastic": {
      "zh": "橡胶橡皮筋拉伸",
      "ja": "ゴム"
    },
    "crossBands": {
      "zh": "十字交叉警戒带",
      "ja": "交差帯"
    },
    "stickerBomb": {
      "zh": "潮酷贴纸炸弹",
      "ja": "ステッカー"
    },
    "neon": {
      "zh": "霓虹发光招牌",
      "ja": "ネオン"
    },
    "keycaps": {
      "zh": "机械键盘键帽",
      "ja": "キーキャップ"
    },
    "bubbles": {
      "zh": "浮动呼吸气泡",
      "ja": "泡"
    },
    "slotMachine": {
      "zh": "老虎机轮盘滚动",
      "ja": "スロット"
    },
    "flipBoard": {
      "zh": "翻页告示牌",
      "ja": "パタパタ"
    },
    "credits": {
      "zh": "垂直片尾滚屏",
      "ja": "エンドロール"
    },
    "zoomRepeat": {
      "zh": "逐级同心放大",
      "ja": "連続拡大"
    },
    "splitHalves": {
      "zh": "上下对半分屏",
      "ja": "上下割り"
    },
    "columnsBig": {
      "zh": "错落双列竖排",
      "ja": "大小縦組"
    },
    "circleWords": {
      "zh": "同心圆环词组",
      "ja": "同心円"
    },
    "dotMatrix": {
      "zh": "点阵LED显示屏",
      "ja": "ドット表示"
    },
    "depthStack": {
      "zh": "空间层次叠推",
      "ja": "奥行き重ね"
    },
    "typeSpecimen": {
      "zh": "字体样本排版",
      "ja": "書体見本"
    },
    "kanjiFocus": {
      "zh": "单字重音突显",
      "ja": "一字強調"
    },
    "halfVertical": {
      "zh": "横竖交错混排",
      "ja": "縦横混植"
    },
    "curtain": {
      "zh": "帷幕徐徐拉开",
      "ja": "幕"
    },
    "equalizer": {
      "zh": "音频频谱律动条",
      "ja": "イコライザー"
    },
    "tape": {
      "zh": "封箱胶带印贴",
      "ja": "テープ"
    },
    "magazine": {
      "zh": "杂志跨页",
      "ja": "杂志跨页"
    },
    "headlineDeck": {
      "zh": "标题与导言",
      "ja": "标题与导言"
    },
    "contents": {
      "zh": "目录",
      "ja": "目录"
    },
    "footnote": {
      "zh": "注脚",
      "ja": "注脚"
    },
    "proofread": {
      "zh": "校样",
      "ja": "校样"
    },
    "numbered": {
      "zh": "编号",
      "ja": "编号"
    },
    "poster": {
      "zh": "海报",
      "ja": "海报"
    },
    "swissGrid": {
      "zh": "瑞士网格",
      "ja": "瑞士网格"
    },
    "dictionary": {
      "zh": "辞典",
      "ja": "辞典"
    },
    "ema": {
      "zh": "绘马",
      "ja": "绘马"
    },
    "ransom": {
      "zh": "剪报字",
      "ja": "剪报字"
    },
    "newspaper": {
      "zh": "报纸",
      "ja": "报纸"
    },
    "vinyl": {
      "zh": "黑胶唱片",
      "ja": "黑胶唱片"
    },
    "cassette": {
      "zh": "卡带",
      "ja": "卡带"
    },
    "bookSpine": {
      "zh": "书背",
      "ja": "书背"
    },
    "polaroid": {
      "zh": "拍立得",
      "ja": "拍立得"
    },
    "stampSheet": {
      "zh": "邮票版张",
      "ja": "邮票版张"
    },
    "postcard": {
      "zh": "明信片",
      "ja": "明信片"
    },
    "letterPaper": {
      "zh": "信纸",
      "ja": "信纸"
    },
    "calendar": {
      "zh": "月历",
      "ja": "月历"
    },
    "chochin": {
      "zh": "灯笼",
      "ja": "灯笼"
    },
    "routeMap": {
      "zh": "路线图",
      "ja": "路线图"
    },
    "stationSign": {
      "zh": "站名牌",
      "ja": "站名牌"
    },
    "noren": {
      "zh": "暖帘",
      "ja": "暖帘"
    },
    "tanzaku": {
      "zh": "短签",
      "ja": "短签"
    },
    "omikuji": {
      "zh": "御神签",
      "ja": "御神签"
    },
    "kakejiku": {
      "zh": "挂轴",
      "ja": "挂轴"
    },
    "shoji": {
      "zh": "障子",
      "ja": "障子"
    },
    "clapper": {
      "zh": "场记板",
      "ja": "场记板"
    },
    "warningLabel": {
      "zh": "警告标签",
      "ja": "警告标签"
    },
    "priceTag": {
      "zh": "价格标签",
      "ja": "价格标签"
    },
    "nameTag": {
      "zh": "名牌",
      "ja": "名牌"
    },
    "stickyNotes": {
      "zh": "便利贴",
      "ja": "便利贴"
    },
    "karuta": {
      "zh": "歌牌",
      "ja": "歌牌"
    },
    "cube": {
      "zh": "立方体",
      "ja": "立方体"
    },
    "cylinder": {
      "zh": "圆柱",
      "ja": "圆柱"
    },
    "flipCards": {
      "zh": "翻卡",
      "ja": "翻卡"
    },
    "accordion": {
      "zh": "风琴折",
      "ja": "风琴折"
    },
    "flag": {
      "zh": "飘扬的旗",
      "ja": "飘扬的旗"
    },
    "ribbon": {
      "zh": "缎带",
      "ja": "缎带"
    },
    "pendulum": {
      "zh": "钟摆",
      "ja": "钟摆"
    },
    "pile": {
      "zh": "文字堆",
      "ja": "文字堆"
    },
    "blocks": {
      "zh": "积木",
      "ja": "积木"
    },
    "balloons": {
      "zh": "文字气球",
      "ja": "文字气球"
    },
    "magnets": {
      "zh": "磁铁",
      "ja": "磁铁"
    },
    "tiles": {
      "zh": "文字磁砖",
      "ja": "文字磁砖"
    },
    "bulbs": {
      "zh": "灯泡招牌",
      "ja": "灯泡招牌"
    },
    "ledScroll": {
      "zh": "电子跑马灯",
      "ja": "电子跑马灯"
    },
    "billboard": {
      "zh": "广告牌",
      "ja": "广告牌"
    },
    "crowdBubbles": {
      "zh": "对话框群",
      "ja": "对话框群"
    },
    "crossword": {
      "zh": "填字游戏",
      "ja": "填字游戏"
    },
    "wordSearch": {
      "zh": "找字游戏",
      "ja": "找字游戏"
    },
    "puzzle": {
      "zh": "拼图",
      "ja": "拼图"
    },
    "shadowPlay": {
      "zh": "皮影戏",
      "ja": "皮影戏"
    },
    "kaleido": {
      "zh": "万花筒",
      "ja": "万花筒"
    },
    "dominoes": {
      "zh": "骨牌",
      "ja": "骨牌"
    },
    "burst": {
      "zh": "爆炸",
      "ja": "爆炸"
    },
    "fisheye": {
      "zh": "鱼眼镜头",
      "ja": "鱼眼镜头"
    },
    "wall": {
      "zh": "墙面透视",
      "ja": "墙面透视"
    },
    "origami": {
      "zh": "折纸",
      "ja": "折纸"
    },
    "zipper": {
      "zh": "拉链",
      "ja": "拉链"
    },
    "sliceStack": {
      "zh": "切片堆叠",
      "ja": "切片堆叠"
    },
    "glitchGrid": {
      "zh": "故障网格",
      "ja": "故障网格"
    },
    "mosaicTiles": {
      "zh": "磁砖拼画",
      "ja": "磁砖拼画"
    },
    "maskReveal": {
      "zh": "文字窗",
      "ja": "文字窗"
    },
    "contour": {
      "zh": "等高线",
      "ja": "等高线"
    },
    "halftoneBig": {
      "zh": "网点巨字",
      "ja": "网点巨字"
    },
    "stencil": {
      "zh": "镂空模板",
      "ja": "镂空模板"
    },
    "title": {
      "zh": "标题",
      "ja": "标题"
    },
    "interlude": {
      "zh": "间奏",
      "ja": "间奏"
    },
    "hrFlashlight": {
      "zh": "Flashlight",
      "ja": "Flashlight"
    },
    "hrDoorGap": {
      "zh": "Door Gap",
      "ja": "Door Gap"
    },
    "hrWallScrawl": {
      "zh": "Wall Scrawl",
      "ja": "Wall Scrawl"
    },
    "hrCctv": {
      "zh": "CCTV Monitor",
      "ja": "CCTV Monitor"
    },
    "hrOuija": {
      "zh": "Spirit Board",
      "ja": "Spirit Board"
    },
    "hrMissing": {
      "zh": "Missing Poster",
      "ja": "Missing Poster"
    },
    "hrWrongOne": {
      "zh": "The Wrong Glyph",
      "ja": "The Wrong Glyph"
    },
    "hrRisingDark": {
      "zh": "Out of the Dark",
      "ja": "Out of the Dark"
    },
    "hrRedacted": {
      "zh": "Redacted File",
      "ja": "Redacted File"
    },
    "hrStaticTv": {
      "zh": "Static TV",
      "ja": "Static TV"
    },
    "hrSpiritPhoto": {
      "zh": "Spirit Photo",
      "ja": "Spirit Photo"
    },
    "hrWrongShadow": {
      "zh": "Wrong Shadow",
      "ja": "Wrong Shadow"
    },
    "tyKeySplit": {
      "zh": "Key Glyph Split",
      "ja": "Key Glyph Split"
    },
    "tyCropGiant": {
      "zh": "Cropped Giant",
      "ja": "Cropped Giant"
    },
    "tyCross": {
      "zh": "Cross Setting",
      "ja": "Cross Setting"
    },
    "tyBandHide": {
      "zh": "Band Cover",
      "ja": "Band Cover"
    },
    "tyRuby": {
      "zh": "Ruby Notes",
      "ja": "Ruby Notes"
    },
    "tyBaseline": {
      "zh": "Ruled Lines",
      "ja": "Ruled Lines"
    },
    "tyScaleSteps": {
      "zh": "Size Crescendo",
      "ja": "Size Crescendo"
    },
    "tyJustify": {
      "zh": "Justified Stack",
      "ja": "Justified Stack"
    },
    "tyIndexTable": {
      "zh": "Glyph Table",
      "ja": "Glyph Table"
    },
    "tySplitType": {
      "zh": "Split Type",
      "ja": "Split Type"
    },
    "tyErode": {
      "zh": "Eroding Repeat",
      "ja": "Eroding Repeat"
    },
    "tyVRuler": {
      "zh": "Vertical Scale",
      "ja": "Vertical Scale"
    },
    "tyFullTrack": {
      "zh": "Full-Width Tracking",
      "ja": "Full-Width Tracking"
    },
    "tyStatCount": {
      "zh": "Glyph Count",
      "ja": "Glyph Count"
    },
    "tyMargin": {
      "zh": "White Space",
      "ja": "White Space"
    },
    "tyRotBlock": {
      "zh": "Rotated Block",
      "ja": "Rotated Block"
    },
    "tySquare": {
      "zh": "Square Setting",
      "ja": "Square Setting"
    },
    "tyLineFocus": {
      "zh": "Line Highlight",
      "ja": "Line Highlight"
    },
    "knSlamStack": {
      "zh": "Slam Stack",
      "ja": "Slam Stack"
    },
    "knQuarterTurn": {
      "zh": "Quarter Turn",
      "ja": "Quarter Turn"
    },
    "knSwapCenter": {
      "zh": "Word Swap",
      "ja": "Word Swap"
    },
    "knZoomDive": {
      "zh": "Dive Into Letter",
      "ja": "Dive Into Letter"
    },
    "knFlowSnap": {
      "zh": "Flow and Snap",
      "ja": "Flow and Snap"
    },
    "knSeesaw": {
      "zh": "Seesaw",
      "ja": "Seesaw"
    },
    "knTypeSlam": {
      "zh": "Type then Slam",
      "ja": "Type then Slam"
    },
    "knRhythmCuts": {
      "zh": "Word Jump Cuts",
      "ja": "Word Jump Cuts"
    },
    "knPathRide": {
      "zh": "Loop Track",
      "ja": "Loop Track"
    },
    "knGearWords": {
      "zh": "Gears",
      "ja": "Gears"
    },
    "knCollide": {
      "zh": "Head-on Crash",
      "ja": "Head-on Crash"
    },
    "knTumble": {
      "zh": "Tumbling Boxes",
      "ja": "Tumbling Boxes"
    },
    "knReflow": {
      "zh": "Vertical to Line",
      "ja": "Vertical to Line"
    },
    "knPadGrid": {
      "zh": "Drum Pads",
      "ja": "Drum Pads"
    }
  },
  "enter": {
    "cut": {
      "zh": "硬切瞬出",
      "ja": "カット"
    },
    "assemble": {
      "zh": "碎片聚拢拼合",
      "ja": "分解→集合"
    },
    "slice": {
      "zh": "错位切片滑入",
      "ja": "スライス"
    },
    "type": {
      "zh": "逐字打字录入",
      "ja": "タイプ"
    },
    "pop": {
      "zh": "弹性微缩弹出",
      "ja": "ポップ"
    },
    "drop": {
      "zh": "重力下坠落定",
      "ja": "落下"
    },
    "stretch": {
      "zh": "纵向弹性拉伸",
      "ja": "伸縮"
    },
    "wipe": {
      "zh": "线性擦除显现",
      "ja": "ワイプ"
    },
    "blur": {
      "zh": "径向虚化聚焦",
      "ja": "ブラー"
    },
    "spin": {
      "zh": "空间3D旋转进入",
      "ja": "回転"
    },
    "flicker": {
      "zh": "光效高频闪现",
      "ja": "点滅"
    },
    "scramble": {
      "zh": "乱码字符解析",
      "ja": "スクランブル"
    },
    "zoom": {
      "zh": "极速推焦变焦",
      "ja": "ズーム"
    },
    "riseMask": {
      "zh": "底部遮罩升起",
      "ja": "下から出現"
    },
    "dropMask": {
      "zh": "顶部遮罩下落",
      "ja": "上から出現"
    },
    "slideL": {
      "zh": "从左侧平移滑入",
      "ja": "左からスライド"
    },
    "slideR": {
      "zh": "从右侧平移滑入",
      "ja": "右からスライド"
    },
    "slideWhole": {
      "zh": "整行整块平移",
      "ja": "全体スライド"
    },
    "flipX": {
      "zh": "Y轴翻转展开",
      "ja": "縦軸フリップ"
    },
    "flipY": {
      "zh": "X轴翻板倒下",
      "ja": "横軸フリップ"
    },
    "domino": {
      "zh": "多米诺顺次翻倒",
      "ja": "ドミノ"
    },
    "fold": {
      "zh": "纸张折叠展开",
      "ja": "折り開き"
    },
    "unroll": {
      "zh": "卷轴向外延展",
      "ja": "巻き開き"
    },
    "strokeDraw": {
      "zh": "线稿笔画填色",
      "ja": "線画から塗り"
    },
    "outlineFill": {
      "zh": "轮廓绘制成型",
      "ja": "輪郭→塗り"
    },
    "splitJoin": {
      "zh": "上下两段合体",
      "ja": "上下合体"
    },
    "vSlice": {
      "zh": "竖条切片交错",
      "ja": "縦スライス"
    },
    "shutter": {
      "zh": "百叶快门开合",
      "ja": "シャッター"
    },
    "iris": {
      "zh": "圆形光圈开合",
      "ja": "アイリス"
    },
    "diagWipe": {
      "zh": "45度斜向擦除",
      "ja": "斜めワイプ"
    },
    "blinds": {
      "zh": "百叶窗翻转显现",
      "ja": "ブラインド"
    },
    "checker": {
      "zh": "棋盘方格错落",
      "ja": "市松"
    },
    "randomOrder": {
      "zh": "字符随机乱序浮现",
      "ja": "ランダム順"
    },
    "bounceBig": {
      "zh": "重力强力反弹",
      "ja": "大ジャンプ"
    },
    "squashDrop": {
      "zh": "落地挤压变形",
      "ja": "潰れて着地"
    },
    "rubber": {
      "zh": "橡皮筋回弹性拉扯",
      "ja": "ゴム伸び"
    },
    "glitchIn": {
      "zh": "信号故障撕裂入场",
      "ja": "グリッチ出現"
    },
    "echoIn": {
      "zh": "多重残影向心汇聚",
      "ja": "残像集束"
    },
    "whip": {
      "zh": "极速横向甩入",
      "ja": "ホイップ"
    },
    "skewIn": {
      "zh": "斜切剪切滑入",
      "ja": "スキュー"
    },
    "trackIn": {
      "zh": "字距由散收拢",
      "ja": "字間収束"
    },
    "trackOut": {
      "zh": "字距由聚推开",
      "ja": "字間拡張"
    },
    "blurStagger": {
      "zh": "阶梯式逐字失焦",
      "ja": "ブラー段差"
    },
    "fadeStagger": {
      "zh": "字符时序逐个淡入",
      "ja": "字ごとフェード"
    },
    "waveIn": {
      "zh": "正弦波浪涌动",
      "ja": "波立ち"
    },
    "spiralIn": {
      "zh": "向心螺旋汇聚",
      "ja": "螺旋集合"
    },
    "zoomOut": {
      "zh": "超大特写急退归位",
      "ja": "巨大→等倍"
    },
    "resolve": {
      "zh": "二进制密文解码",
      "ja": "解読"
    },
    "magnet": {
      "zh": "强磁极速吸附",
      "ja": "磁石"
    },
    "inkBleed": {
      "zh": "水墨浸润晕染",
      "ja": "にじみ"
    },
    "neonOn": {
      "zh": "霓虹发光通电点亮",
      "ja": "ネオン点灯"
    },
    "cursorSweep": {
      "zh": "雷达光标横扫显影",
      "ja": "カーソル掃引"
    },
    "stamp": {
      "zh": "印章重力砸落盖章",
      "ja": "スタンプ"
    },
    "springIn": {
      "zh": "弹簧",
      "ja": "弹簧"
    },
    "pendulum": {
      "zh": "钟摆",
      "ja": "钟摆"
    },
    "rollIn": {
      "zh": "滚入",
      "ja": "滚入"
    },
    "slingshot": {
      "zh": "弹弓",
      "ja": "弹弓"
    },
    "rockSettle": {
      "zh": "摇晃着地",
      "ja": "摇晃着地"
    },
    "bounceBall": {
      "zh": "弹跳球",
      "ja": "弹跳球"
    },
    "snapRail": {
      "zh": "吸附对齐",
      "ja": "吸附对齐"
    },
    "fanOpen": {
      "zh": "扇子展开",
      "ja": "扇子展开"
    },
    "cylinder": {
      "zh": "圆柱旋转",
      "ja": "圆柱旋转"
    },
    "shuffle": {
      "zh": "洗牌",
      "ja": "洗牌"
    },
    "stopMotion": {
      "zh": "定格动画",
      "ja": "定格动画"
    },
    "ripple": {
      "zh": "涟漪",
      "ja": "涟漪"
    },
    "zipper": {
      "zh": "拉链",
      "ja": "拉链"
    },
    "zoomAlt": {
      "zh": "交错缩放",
      "ja": "交错缩放"
    },
    "tiltUp": {
      "zh": "站起",
      "ja": "站起"
    },
    "stickerPeel": {
      "zh": "贴上贴纸",
      "ja": "贴上贴纸"
    },
    "crumple": {
      "zh": "揉皱还原",
      "ja": "揉皱还原"
    },
    "noteUnfold": {
      "zh": "展开信纸",
      "ja": "展开信纸"
    },
    "tornJoin": {
      "zh": "撕纸拼合",
      "ja": "撕纸拼合"
    },
    "splitFlap": {
      "zh": "翻牌",
      "ja": "翻牌"
    },
    "overexpose": {
      "zh": "过曝",
      "ja": "过曝"
    },
    "glint": {
      "zh": "反光一闪",
      "ja": "反光一闪"
    },
    "loupe": {
      "zh": "放大镜",
      "ja": "放大镜"
    },
    "filmFeed": {
      "zh": "胶片滚动",
      "ja": "胶片滚动"
    },
    "backlight": {
      "zh": "逆光",
      "ja": "逆光"
    },
    "lightLeak": {
      "zh": "漏光",
      "ja": "漏光"
    },
    "heatHaze": {
      "zh": "热浪扭曲",
      "ja": "热浪扭曲"
    },
    "crtOn": {
      "zh": "CRT 开机",
      "ja": "CRT 开机"
    },
    "interlace": {
      "zh": "交错扫描",
      "ja": "交错扫描"
    },
    "loadingBar": {
      "zh": "加载条",
      "ja": "加载条"
    },
    "dither": {
      "zh": "抖动",
      "ja": "抖动"
    },
    "odometer": {
      "zh": "数字滚轮",
      "ja": "数字滚轮"
    },
    "matrixRain": {
      "zh": "数据雨",
      "ja": "数据雨"
    },
    "hatchFill": {
      "zh": "斜线→实心",
      "ja": "斜线→实心"
    },
    "brushReveal": {
      "zh": "笔触扫出",
      "ja": "笔触扫出"
    },
    "inkDrop": {
      "zh": "墨滴",
      "ja": "墨滴"
    },
    "quarters": {
      "zh": "四方聚合",
      "ja": "四方聚合"
    },
    "invertBox": {
      "zh": "反转挖空",
      "ja": "反转挖空"
    },
    "printRegister": {
      "zh": "套印错位",
      "ja": "套印错位"
    },
    "echoCount": {
      "zh": "数拍进场",
      "ja": "数拍进场"
    },
    "liquidFill": {
      "zh": "水位上升",
      "ja": "水位上升"
    },
    "windBlown": {
      "zh": "乘风而来",
      "ja": "乘风而来"
    },
    "strokeOrder": {
      "zh": "逐笔书写",
      "ja": "逐笔书写"
    },
    "clockWipe": {
      "zh": "顺时针",
      "ja": "顺时针"
    },
    "shadowFirst": {
      "zh": "影子先落",
      "ja": "影子先落"
    },
    "bubbles": {
      "zh": "泡泡",
      "ja": "泡泡"
    },
    "tokoroten": {
      "zh": "挤压成条",
      "ja": "挤压成条"
    },
    "hrBlinkCreep": {
      "zh": "Between Blinks",
      "ja": "Between Blinks"
    },
    "hrJumpScare": {
      "zh": "Jump Scare",
      "ja": "Jump Scare"
    },
    "hrUneasy": {
      "zh": "Uneasy Timing",
      "ja": "Uneasy Timing"
    },
    "hrVhold": {
      "zh": "Vertical Hold",
      "ja": "Vertical Hold"
    },
    "hrMirrorSnap": {
      "zh": "Mirror Writing",
      "ja": "Mirror Writing"
    },
    "hrManifest": {
      "zh": "Manifest",
      "ja": "Manifest"
    },
    "hrClawReveal": {
      "zh": "Claw Marks",
      "ja": "Claw Marks"
    },
    "tyKeyFirst": {
      "zh": "Key Glyph First",
      "ja": "Key Glyph First"
    },
    "tyLineWipe": {
      "zh": "Line-by-Line Wipe",
      "ja": "Line-by-Line Wipe"
    },
    "tyZoomOne": {
      "zh": "One by One Zoom",
      "ja": "One by One Zoom"
    },
    "tyUnderLift": {
      "zh": "Rise from Underline",
      "ja": "Rise from Underline"
    },
    "tyDotGrow": {
      "zh": "Dot to Glyph",
      "ja": "Dot to Glyph"
    },
    "tyBracketOpen": {
      "zh": "Brackets Open",
      "ja": "Brackets Open"
    },
    "tyRetype": {
      "zh": "Retype",
      "ja": "Retype"
    },
    "tyRubyDrop": {
      "zh": "From Ruby",
      "ja": "From Ruby"
    },
    "knWordSlam": {
      "zh": "Word Slam",
      "ja": "Word Slam"
    },
    "knTypeToSlam": {
      "zh": "Type and Grow",
      "ja": "Type and Grow"
    },
    "knReplaceIn": {
      "zh": "Swap In",
      "ja": "Swap In"
    },
    "knHingeDrop": {
      "zh": "Hinge Drop",
      "ja": "Hinge Drop"
    },
    "knLoopIn": {
      "zh": "Loop In",
      "ja": "Loop In"
    },
    "knPushIn": {
      "zh": "Push In",
      "ja": "Push In"
    },
    "knInertia": {
      "zh": "Hard Brake",
      "ja": "Hard Brake"
    },
    "knWordSpin": {
      "zh": "Word Spin",
      "ja": "Word Spin"
    },
    "knDiveIn": {
      "zh": "Words From Camera",
      "ja": "Words From Camera"
    },
    "knStretchOut": {
      "zh": "Tape Stretch",
      "ja": "Tape Stretch"
    }
  },
  "hold": {
    "still": {
      "zh": "纯净平稳静止",
      "ja": "静止"
    },
    "jitter": {
      "zh": "高频微弱抖动",
      "ja": "ジッター"
    },
    "drift": {
      "zh": "空间微漂漫游",
      "ja": "ドリフト"
    },
    "breathe": {
      "zh": "柔和起伏呼吸",
      "ja": "呼吸"
    },
    "wave": {
      "zh": "正弦平滑游走",
      "ja": "ウェーブ"
    },
    "glitchtick": {
      "zh": "偶发瞬断故障",
      "ja": "グリッチ"
    },
    "float": {
      "zh": "失重轻盈悬浮",
      "ja": "ふわふわ"
    },
    "sway": {
      "zh": "微风左右摇曳",
      "ja": "ゆらぎ"
    },
    "pulse": {
      "zh": "周期性律动脉冲",
      "ja": "脈動"
    },
    "shimmer": {
      "zh": "微细流光闪烁",
      "ja": "きらめき"
    },
    "colorRun": {
      "zh": "霓虹炫彩掠过",
      "ja": "色が走る"
    },
    "rotateSlow": {
      "zh": "恒速平缓自转",
      "ja": "ゆっくり回転"
    },
    "trackBreathe": {
      "zh": "字距舒缓伸缩",
      "ja": "字間の呼吸"
    },
    "skewWobble": {
      "zh": "倾斜剪切微颤",
      "ja": "斜め揺れ"
    },
    "beatHop": {
      "zh": "音乐重拍弹跳",
      "ja": "拍で跳ねる"
    },
    "hWave": {
      "zh": "水平波纹涟漪",
      "ja": "横波"
    },
    "heartbeat": {
      "zh": "强劲节奏鼓动",
      "ja": "鼓動"
    },
    "orbitSmall": {
      "zh": "微小椭圆轨道运转",
      "ja": "小さな円運動"
    },
    "jelly": {
      "zh": "果冻凝胶弹颤",
      "ja": "ゼリー"
    },
    "scanBand": {
      "zh": "CRT扫描光带滚掠",
      "ja": "走査帯"
    },
    "noiseDrift": {
      "zh": "噪波随机漂移",
      "ja": "ノイズ漂流"
    },
    "tilt": {
      "zh": "跷跷板左右微倾",
      "ja": "シーソー"
    },
    "zoomSlow": {
      "zh": "镜头极其缓慢推进",
      "ja": "じわ寄り"
    },
    "stretchPulse": {
      "zh": "横向微幅呼吸张弛",
      "ja": "横伸び拍"
    },
    "glitchJump": {
      "zh": "突发随机位移跳跃",
      "ja": "時々ずれる"
    },
    "echoTrail": {
      "zh": "连续拖曳轻微残影",
      "ja": "残像を引く"
    },
    "glowFlicker": {
      "zh": "烛火摇曳",
      "ja": "烛火摇曳"
    },
    "windGust": {
      "zh": "阵风",
      "ja": "阵风"
    },
    "dangle": {
      "zh": "悬吊",
      "ja": "悬吊"
    },
    "eqBounce": {
      "zh": "随音量伸缩",
      "ja": "随音量伸缩"
    },
    "flashBox": {
      "zh": "随拍反转",
      "ja": "随拍反转"
    },
    "glintSweep": {
      "zh": "光泽扫过",
      "ja": "光泽扫过"
    },
    "flipSwap": {
      "zh": "偶尔翻面",
      "ja": "偶尔翻面"
    },
    "shadowSway": {
      "zh": "影子摇晃",
      "ja": "影子摇晃"
    },
    "magnetJiggle": {
      "zh": "磁力",
      "ja": "磁力"
    },
    "typeRattle": {
      "zh": "打字震动",
      "ja": "打字震动"
    },
    "focusRack": {
      "zh": "移焦",
      "ja": "移焦"
    },
    "pluckString": {
      "zh": "拨弦",
      "ja": "拨弦"
    },
    "hrTwitch": {
      "zh": "Twitch",
      "ja": "Twitch"
    },
    "hrStare": {
      "zh": "Staring Glyph",
      "ja": "Staring Glyph"
    },
    "hrLagOne": {
      "zh": "The Late One",
      "ja": "The Late One"
    },
    "hrFlickerLight": {
      "zh": "Failing Light",
      "ja": "Failing Light"
    },
    "tyKeyPulse": {
      "zh": "Key Glyph Pulse",
      "ja": "Key Glyph Pulse"
    },
    "tyReadCursor": {
      "zh": "Reading Cursor",
      "ja": "Reading Cursor"
    },
    "tyOutlineBlink": {
      "zh": "Outline Blink",
      "ja": "Outline Blink"
    },
    "tyTrackStep": {
      "zh": "Tracking Steps",
      "ja": "Tracking Steps"
    },
    "knWordPulse": {
      "zh": "Word Pulse",
      "ja": "Word Pulse"
    },
    "knCounterRock": {
      "zh": "Counter Rock",
      "ja": "Counter Rock"
    },
    "knWordRide": {
      "zh": "Word Surf",
      "ja": "Word Surf"
    },
    "knTickShift": {
      "zh": "Tick Shift",
      "ja": "Tick Shift"
    },
    "knBeatLean": {
      "zh": "Beat Lean",
      "ja": "Beat Lean"
    },
    "knGapBreath": {
      "zh": "Breathing Gaps",
      "ja": "Breathing Gaps"
    }
  },
  "exit": {
    "cut": {
      "zh": "硬切熄灭",
      "ja": "カット"
    },
    "explode": {
      "zh": "粒子炸裂迸发",
      "ja": "爆散"
    },
    "fall": {
      "zh": "结构崩塌坠落",
      "ja": "崩落"
    },
    "drift": {
      "zh": "化作微风雾散",
      "ja": "霧散"
    },
    "slice": {
      "zh": "水平切片划离",
      "ja": "スライス退場"
    },
    "wipe": {
      "zh": "线性擦除收场",
      "ja": "ワイプ退場"
    },
    "shrink": {
      "zh": "向心收缩消失",
      "ja": "収縮"
    },
    "blur": {
      "zh": "高速虚化散焦",
      "ja": "ブラー退場"
    },
    "stretch": {
      "zh": "弹性拉伸穿出",
      "ja": "伸縮退場"
    },
    "scatter": {
      "zh": "四散飞溅离析",
      "ja": "飛散"
    },
    "glitch": {
      "zh": "花屏解体解散",
      "ja": "グリッチ退場"
    },
    "sinkMask": {
      "zh": "水平沉落入地下",
      "ja": "沈む"
    },
    "riseOut": {
      "zh": "垂直冲顶穿出",
      "ja": "上へ抜ける"
    },
    "slideOutL": {
      "zh": "向左疾速滑离",
      "ja": "左へ流れる"
    },
    "slideOutR": {
      "zh": "向右疾速滑离",
      "ja": "右へ流れる"
    },
    "flipOutX": {
      "zh": "双扉合拢退场",
      "ja": "扉が閉まる"
    },
    "flipOutY": {
      "zh": "扑地向前倒塌",
      "ja": "パタン倒れ"
    },
    "foldOut": {
      "zh": "向内折叠闭合",
      "ja": "折り畳み"
    },
    "squash": {
      "zh": "垂直挤压压扁",
      "ja": "潰れる"
    },
    "trackOutWide": {
      "zh": "字距无限开阔散开",
      "ja": "字間が開く"
    },
    "collapse": {
      "zh": "黑洞中心坍缩",
      "ja": "吸い込み"
    },
    "zoomThrough": {
      "zh": "迎面扑屏冲过",
      "ja": "手前へ抜ける"
    },
    "zoomFar": {
      "zh": "深处景深隐退",
      "ja": "奥へ遠ざかる"
    },
    "spinOut": {
      "zh": "旋转离心飞离",
      "ja": "回って消える"
    },
    "twist": {
      "zh": "轴向旋钮式扭曲",
      "ja": "ねじれ"
    },
    "waveOut": {
      "zh": "随波浪波散坍塌",
      "ja": "波で崩れる"
    },
    "blurOutStagger": {
      "zh": "阶梯依次虚化失焦",
      "ja": "字ごとボケ"
    },
    "undraw": {
      "zh": "倒退缩回线框",
      "ja": "線に戻る"
    },
    "outlineOut": {
      "zh": "实色抽离留边",
      "ja": "塗りが抜ける"
    },
    "irisClose": {
      "zh": "光圈收拢封闭",
      "ja": "アイリス"
    },
    "diagWipeOut": {
      "zh": "斜向收拢收场",
      "ja": "斜めワイプ"
    },
    "blindsClose": {
      "zh": "百叶折叶闭合",
      "ja": "ブラインド"
    },
    "checkerOut": {
      "zh": "棋盘方格逐块离场",
      "ja": "市松"
    },
    "splitApart": {
      "zh": "上下分道扬镳",
      "ja": "上下に割れる"
    },
    "vSliceDrop": {
      "zh": "竖条错落坠落",
      "ja": "縦スライス落下"
    },
    "melt": {
      "zh": "熔融液化滴落",
      "ja": "溶ける"
    },
    "dissolve": {
      "zh": "细腻颗粒解离",
      "ja": "ほろほろ"
    },
    "backspace": {
      "zh": "退格一字一删",
      "ja": "バックスペース"
    },
    "scrambleOut": {
      "zh": "退化成乱码符",
      "ja": "記号化"
    },
    "glitchDissolve": {
      "zh": "像素块状崩解",
      "ja": "ブロック化"
    },
    "echoOut": {
      "zh": "层层回声回荡",
      "ja": "残響"
    },
    "whipOut": {
      "zh": "鞭甩横扫带走",
      "ja": "ホイップ"
    },
    "gravity": {
      "zh": "失重直线坠下",
      "ja": "重力落下"
    },
    "popOut": {
      "zh": "气泡戳破弹碎",
      "ja": "弾ける"
    },
    "burn": {
      "zh": "烈火烧尽灰烬",
      "ja": "焼失"
    },
    "sweepCover": {
      "zh": "黑色横条封挡",
      "ja": "バーで隠す"
    },
    "shatterLite": {
      "zh": "四片破碎飞离",
      "ja": "四分割飛散"
    },
    "peelOff": {
      "zh": "撕下贴纸",
      "ja": "撕下贴纸"
    },
    "crumpleOut": {
      "zh": "揉成纸团丢掉",
      "ja": "揉成纸团丢掉"
    },
    "tearOut": {
      "zh": "撕掉",
      "ja": "撕掉"
    },
    "scorchOut": {
      "zh": "烧焦消失",
      "ja": "烧焦消失"
    },
    "overexposeOut": {
      "zh": "过曝泛白",
      "ja": "过曝泛白"
    },
    "scanOut": {
      "zh": "扫描线消除",
      "ja": "扫描线消除"
    },
    "stripesOut": {
      "zh": "条纹消除",
      "ja": "条纹消除"
    },
    "halftoneOut": {
      "zh": "化为网点",
      "ja": "化为网点"
    },
    "eraserOut": {
      "zh": "黑板擦擦掉",
      "ja": "黑板擦擦掉"
    },
    "vacuumOut": {
      "zh": "吸入一点",
      "ja": "吸入一点"
    },
    "sandOut": {
      "zh": "化沙飞散",
      "ja": "化沙飞散"
    },
    "shredOut": {
      "zh": "碎纸机",
      "ja": "碎纸机"
    },
    "dominoOut": {
      "zh": "骨牌倒下",
      "ja": "骨牌倒下"
    },
    "hingeOut": {
      "zh": "单边脱落",
      "ja": "单边脱落"
    },
    "rocketOff": {
      "zh": "发射升空",
      "ja": "发射升空"
    },
    "bounceOff": {
      "zh": "弹跳离开",
      "ja": "弹跳离开"
    },
    "balloonOff": {
      "zh": "气球飞走",
      "ja": "气球飞走"
    },
    "deflateOut": {
      "zh": "泄气飞走",
      "ja": "泄气飞走"
    },
    "hazeOut": {
      "zh": "消失于热浪",
      "ja": "消失于热浪"
    },
    "glassBreak": {
      "zh": "玻璃碎裂",
      "ja": "玻璃碎裂"
    },
    "zipOut": {
      "zh": "拉链",
      "ja": "拉链"
    },
    "clapShut": {
      "zh": "中央闭合",
      "ja": "中央闭合"
    },
    "lampOff": {
      "zh": "熄灯",
      "ja": "熄灯"
    },
    "slotOut": {
      "zh": "老虎机转动",
      "ja": "老虎机转动"
    },
    "clockOut": {
      "zh": "时钟擦除",
      "ja": "时钟擦除"
    },
    "matrixOut": {
      "zh": "数字雨",
      "ja": "数字雨"
    },
    "tornadoOut": {
      "zh": "龙卷风",
      "ja": "龙卷风"
    },
    "rollUpOut": {
      "zh": "卷起",
      "ja": "卷起"
    },
    "snakeOut": {
      "zh": "排队离开",
      "ja": "排队离开"
    },
    "flutterOut": {
      "zh": "飘落",
      "ja": "飘落"
    },
    "rollOff": {
      "zh": "滚走",
      "ja": "滚走"
    },
    "fanClose": {
      "zh": "收起扇子",
      "ja": "收起扇子"
    },
    "rgbSplitOut": {
      "zh": "分色",
      "ja": "分色"
    },
    "shockOut": {
      "zh": "冲击波",
      "ja": "冲击波"
    },
    "floodOut": {
      "zh": "淹没",
      "ja": "淹没"
    },
    "slashOut": {
      "zh": "一刀两断",
      "ja": "一刀两断"
    },
    "mosaicOut": {
      "zh": "马赛克",
      "ja": "马赛克"
    },
    "scribbleOut": {
      "zh": "乱涂抹消",
      "ja": "乱涂抹消"
    },
    "candleOut": {
      "zh": "吹熄",
      "ja": "吹熄"
    },
    "hrPulledDown": {
      "zh": "Pulled Under",
      "ja": "Pulled Under"
    },
    "hrLookBack": {
      "zh": "One Remains",
      "ja": "One Remains"
    },
    "hrTurnAway": {
      "zh": "Turn Away",
      "ja": "Turn Away"
    },
    "hrShiver": {
      "zh": "Shiver Out",
      "ja": "Shiver Out"
    },
    "hrSwallow": {
      "zh": "Swallowed",
      "ja": "Swallowed"
    },
    "hrFlickerDie": {
      "zh": "Dying Flicker",
      "ja": "Dying Flicker"
    },
    "hrDrain": {
      "zh": "Drain",
      "ja": "Drain"
    },
    "tyStrike": {
      "zh": "Strike Out",
      "ja": "Strike Out"
    },
    "tyToDot": {
      "zh": "Back to Dots",
      "ja": "Back to Dots"
    },
    "tyLineFeed": {
      "zh": "Line Feed",
      "ja": "Line Feed"
    },
    "tyBracketClose": {
      "zh": "Brackets Close",
      "ja": "Brackets Close"
    },
    "tyToIndex": {
      "zh": "Turn to Numbers",
      "ja": "Turn to Numbers"
    },
    "tyKeyLast": {
      "zh": "Key Glyph Last",
      "ja": "Key Glyph Last"
    },
    "tyUnderSink": {
      "zh": "Sink into Underline",
      "ja": "Sink into Underline"
    },
    "tyFoldVert": {
      "zh": "Fold to Vertical",
      "ja": "Fold to Vertical"
    },
    "knWordKick": {
      "zh": "Word Kick",
      "ja": "Word Kick"
    },
    "knPushOut": {
      "zh": "Push Out",
      "ja": "Push Out"
    },
    "knDiveGlyph": {
      "zh": "Dive Into Letter",
      "ja": "Dive Into Letter"
    },
    "knLaunch": {
      "zh": "Launch",
      "ja": "Launch"
    },
    "knWordBlink": {
      "zh": "Words Blink Out",
      "ja": "Words Blink Out"
    },
    "knCloseGap": {
      "zh": "Close the Gaps",
      "ja": "Close the Gaps"
    },
    "knJumpCutOut": {
      "zh": "Jump Cut",
      "ja": "Jump Cut"
    },
    "knStackAway": {
      "zh": "Stack and Drop",
      "ja": "Stack and Drop"
    }
  },
  "decor": {
    "brackets": {
      "zh": "直角对准框",
      "ja": "枠マーク"
    },
    "rings": {
      "zh": "空间定位圆环",
      "ja": "座標の円"
    },
    "dots": {
      "zh": "虚线刻度圆圈",
      "ja": "ドットの輪"
    },
    "arrows": {
      "zh": "动感指引箭头",
      "ja": "矢印"
    },
    "slash": {
      "zh": "斜切斩击切线",
      "ja": "スラッシュ"
    },
    "sparks": {
      "zh": "碰撞四溢火星",
      "ja": "スパーク"
    },
    "leaders": {
      "zh": "折线数据引线",
      "ja": "引き出し線"
    },
    "waveform": {
      "zh": "音乐音频声波",
      "ja": "波形"
    },
    "barcode": {
      "zh": "工业商品条形码",
      "ja": "バーコード"
    },
    "grid": {
      "zh": "工程视距网格",
      "ja": "グリッド"
    },
    "stripes": {
      "zh": "斜向警示斑马线",
      "ja": "ストライプ"
    },
    "blobs": {
      "zh": "潮流油墨污斑",
      "ja": "インクの染み"
    },
    "bars": {
      "zh": "粗质感色块条",
      "ja": "荒い帯"
    },
    "shapes": {
      "zh": "基础几何体组合",
      "ja": "図形"
    },
    "counter": {
      "zh": "动态滚动计数器",
      "ja": "大きな数字"
    },
    "crosshair": {
      "zh": "精准十字瞄准线",
      "ja": "照準線"
    },
    "cropMarks": {
      "zh": "印刷对位裁切角标",
      "ja": "トンボ"
    },
    "reticle": {
      "zh": "科技目标锁定框",
      "ja": "ロックオン"
    },
    "radar": {
      "zh": "雷达旋转扫描网",
      "ja": "レーダー"
    },
    "progressRing": {
      "zh": "百分比环形进度条",
      "ja": "進行リング"
    },
    "timecodeBar": {
      "zh": "电影级时间码条",
      "ja": "タイムコード"
    },
    "rulerEdge": {
      "zh": "画面外侧刻度标尺",
      "ja": "端の定規"
    },
    "dimension": {
      "zh": "工程制图尺寸线",
      "ja": "寸法線"
    },
    "indexNum": {
      "zh": "镜头编号序号码",
      "ja": "通し番号"
    },
    "dateStamp": {
      "zh": "复古相机日期水印",
      "ja": "日付写真"
    },
    "qrBlock": {
      "zh": "二维码矩阵图块",
      "ja": "QR風ブロック"
    },
    "glitchRects": {
      "zh": "数据故障碎片",
      "ja": "グリッチ片"
    },
    "concentricSquares": {
      "zh": "多重同心正方形",
      "ja": "同心四角"
    },
    "triangleSpin": {
      "zh": "立体旋转三角",
      "ja": "回転三角"
    },
    "lineBurst": {
      "zh": "放射性速度爆发线",
      "ja": "放射線"
    },
    "plusGrid": {
      "zh": "科技感十字十字点阵",
      "ja": "プラス格子"
    },
    "guides": {
      "zh": "版面辅助对齐虚线",
      "ja": "ガイド線"
    },
    "waveLine": {
      "zh": "正弦震荡波浪折线",
      "ja": "波線"
    },
    "spiralLine": {
      "zh": "螺旋回向连线",
      "ja": "渦巻き"
    },
    "halftonePatch": {
      "zh": "报纸网点印刷色块",
      "ja": "網点"
    },
    "checkerStrip": {
      "zh": "棋盘格修饰带",
      "ja": "市松の帯"
    },
    "beatRing": {
      "zh": "音乐重音律动环",
      "ja": "拍の輪"
    },
    "orbitDots": {
      "zh": "轨道运转公转光点",
      "ja": "周回する点"
    },
    "constellation": {
      "zh": "星座连线点阵",
      "ja": "星座"
    },
    "confetti": {
      "zh": "彩带节日纸屑",
      "ja": "紙吹雪"
    },
    "petals": {
      "zh": "飞舞飘落花瓣",
      "ja": "花びら"
    },
    "rainStreaks": {
      "zh": "纵向雨丝划痕",
      "ja": "雨の筋"
    },
    "snow": {
      "zh": "漫天飞雪微粒",
      "ja": "雪"
    },
    "lightLeak": {
      "zh": "胶片真实边缘漏光",
      "ja": "光漏れ"
    },
    "bokeh": {
      "zh": "梦幻散焦光斑",
      "ja": "ボケ玉"
    },
    "speedCorner": {
      "zh": "角落向心速度线",
      "ja": "集中線"
    },
    "risingParticles": {
      "zh": "空间升腾荧光微粒",
      "ja": "立ち上る粒"
    },
    "twinkle": {
      "zh": "四角十字闪烁星芒",
      "ja": "きらめき"
    },
    "brushStroke": {
      "zh": "水墨飞白书法笔触",
      "ja": "筆の払い"
    },
    "tapePieces": {
      "zh": "和纸遮蔽撕边胶带",
      "ja": "マスキングテープ"
    },
    "scribbleCircle": {
      "zh": "涂鸦圆圈圈记",
      "ja": "手描きの囲み"
    },
    "scribbleUnder": {
      "zh": "手绘波浪下划线",
      "ja": "手描き下線"
    },
    "crossOut": {
      "zh": "手写推敲划线修改",
      "ja": "推敲の走り書き"
    },
    "highlightMark": {
      "zh": "荧光笔高亮划记",
      "ja": "蛍光マーカー"
    },
    "heartsStars": {
      "zh": "潮流爱心与星芒徽章",
      "ja": "ハートと星"
    },
    "watermarkKanji": {
      "zh": "巨幅半透水印汉字",
      "ja": "透かし大漢字"
    },
    "verticalStrip": {
      "zh": "竖排装饰竖条",
      "ja": "縦書き帯"
    },
    "romajiLine": {
      "zh": "罗马拼音微型注字",
      "ja": "ローマ字"
    },
    "bracketsJP": {
      "zh": "六角黑括注符【】",
      "ja": "隅付き括弧"
    },
    "seal": {
      "zh": "篆刻朱红小印章",
      "ja": "落款"
    },
    "kamon": {
      "zh": "家纹",
      "ja": "家纹"
    },
    "seigaiha": {
      "zh": "青海波",
      "ja": "青海波"
    },
    "asanoha": {
      "zh": "麻叶纹",
      "ja": "麻叶纹"
    },
    "hanabi": {
      "zh": "烟火",
      "ja": "烟火"
    },
    "chochin": {
      "zh": "灯笼",
      "ja": "灯笼"
    },
    "shimenawa": {
      "zh": "注连绳",
      "ja": "注连绳"
    },
    "sensu": {
      "zh": "扇子",
      "ja": "扇子"
    },
    "tsukiKumo": {
      "zh": "云中月",
      "ja": "云中月"
    },
    "momiji": {
      "zh": "枫叶",
      "ja": "枫叶"
    },
    "namiGashira": {
      "zh": "浪头",
      "ja": "浪头"
    },
    "kasumi": {
      "zh": "霞",
      "ja": "霞"
    },
    "hexGrid": {
      "zh": "六角网格",
      "ja": "六角网格"
    },
    "spectrumRing": {
      "zh": "环形频谱",
      "ja": "环形频谱"
    },
    "dataColumns": {
      "zh": "数据列",
      "ja": "数据列"
    },
    "spinner": {
      "zh": "加载中",
      "ja": "加载中"
    },
    "headingTape": {
      "zh": "方位刻度",
      "ja": "方位刻度"
    },
    "glyphLock": {
      "zh": "文字锁定",
      "ja": "文字锁定"
    },
    "atomOrbit": {
      "zh": "原子轨道",
      "ja": "原子轨道"
    },
    "sonarArcs": {
      "zh": "声波",
      "ja": "声波"
    },
    "circuit": {
      "zh": "电路",
      "ja": "电路"
    },
    "swatches": {
      "zh": "色票",
      "ja": "色票"
    },
    "ruledLines": {
      "zh": "横线笔记",
      "ja": "横线笔记"
    },
    "registration": {
      "zh": "套准标记",
      "ja": "套准标记"
    },
    "punchHoles": {
      "zh": "打孔",
      "ja": "打孔"
    },
    "staple": {
      "zh": "钉书针",
      "ja": "钉书针"
    },
    "paperClip": {
      "zh": "回纹针",
      "ja": "回纹针"
    },
    "indexTabs": {
      "zh": "索引标签",
      "ja": "索引标签"
    },
    "vines": {
      "zh": "藤蔓",
      "ja": "藤蔓"
    },
    "cloudPuffs": {
      "zh": "云朵",
      "ja": "云朵"
    },
    "starField": {
      "zh": "星空",
      "ja": "星空"
    },
    "moonPhases": {
      "zh": "月相",
      "ja": "月相"
    },
    "sunRays": {
      "zh": "阳光",
      "ja": "阳光"
    },
    "rainRipples": {
      "zh": "雨滴涟漪",
      "ja": "雨滴涟漪"
    },
    "bubbles": {
      "zh": "肥皂泡",
      "ja": "肥皂泡"
    },
    "smoke": {
      "zh": "烟",
      "ja": "烟"
    },
    "dandelion": {
      "zh": "蒲公英",
      "ja": "蒲公英"
    },
    "fireflies": {
      "zh": "萤火虫",
      "ja": "萤火虫"
    },
    "memphis": {
      "zh": "孟菲斯",
      "ja": "孟菲斯"
    },
    "zigzagRibbon": {
      "zh": "锯齿缎带",
      "ja": "锯齿缎带"
    },
    "polkaPatch": {
      "zh": "圆点",
      "ja": "圆点"
    },
    "stripeCircle": {
      "zh": "条纹圆",
      "ja": "条纹圆"
    },
    "decoCorners": {
      "zh": "装饰角",
      "ja": "装饰角"
    },
    "halfCircles": {
      "zh": "半圆堆叠",
      "ja": "半圆堆叠"
    },
    "loopArrows": {
      "zh": "循环箭头",
      "ja": "循环箭头"
    },
    "starburst": {
      "zh": "星芒",
      "ja": "星芒"
    },
    "tally": {
      "zh": "画正字",
      "ja": "画正字"
    },
    "cursorClick": {
      "zh": "光标",
      "ja": "光标"
    },
    "windowChrome": {
      "zh": "窗口",
      "ja": "窗口"
    },
    "progressBar": {
      "zh": "进度条",
      "ja": "进度条"
    },
    "toggleSwitch": {
      "zh": "切换开关",
      "ja": "切换开关"
    },
    "notifBell": {
      "zh": "通知",
      "ja": "通知"
    },
    "likeCounter": {
      "zh": "按赞数",
      "ja": "按赞数"
    },
    "mediaControls": {
      "zh": "播放按钮",
      "ja": "播放按钮"
    },
    "volumeBars": {
      "zh": "音量",
      "ja": "音量"
    },
    "musicNotes": {
      "zh": "音符",
      "ja": "音符"
    },
    "hrScratches": {
      "zh": "Claw Scratches",
      "ja": "Claw Scratches"
    },
    "hrSigil": {
      "zh": "Sigil",
      "ja": "Sigil"
    },
    "hrWatchEye": {
      "zh": "Watching Eye",
      "ja": "Watching Eye"
    },
    "hrStaticPatch": {
      "zh": "Static Patches",
      "ja": "Static Patches"
    },
    "hrDustBeam": {
      "zh": "Dusty Light Beam",
      "ja": "Dusty Light Beam"
    },
    "hrDrips": {
      "zh": "Ink Drips",
      "ja": "Ink Drips"
    },
    "hrCracks": {
      "zh": "Cracks",
      "ja": "Cracks"
    },
    "tyColophon": {
      "zh": "Colophon",
      "ja": "Colophon"
    },
    "tyRunningHead": {
      "zh": "Running Head & Folio",
      "ja": "Running Head & Folio"
    },
    "tyGlyphBody": {
      "zh": "Glyph Body Lines",
      "ja": "Glyph Body Lines"
    },
    "tyTextRule": {
      "zh": "Text Rule",
      "ja": "Text Rule"
    },
    "tyTypeScale": {
      "zh": "Type Scale",
      "ja": "Type Scale"
    },
    "tyBigPunct": {
      "zh": "Big Quote Marks",
      "ja": "Big Quote Marks"
    },
    "knSpeedTrail": {
      "zh": "Trailing Speed Lines",
      "ja": "Trailing Speed Lines"
    },
    "knWordTicks": {
      "zh": "Word Counter",
      "ja": "Word Counter"
    }
  },
  "treat": {
    "none": {
      "zh": "纯净原生无加工",
      "ja": "なし"
    },
    "outline": {
      "zh": "经典镂空描边字",
      "ja": "袋文字"
    },
    "outlineFill": {
      "zh": "实心填色加描边",
      "ja": "縁取り"
    },
    "doubleOutline": {
      "zh": "内外双层轮廓",
      "ja": "二重縁"
    },
    "extrude": {
      "zh": "3D厚度立体挤出",
      "ja": "立体"
    },
    "longShadow": {
      "zh": "45度极简长阴影",
      "ja": "長い影"
    },
    "hardShadow": {
      "zh": "硬边错位投下叠影",
      "ja": "ずらし影"
    },
    "softShadow": {
      "zh": "柔和高斯弥散阴影",
      "ja": "ぼかし影"
    },
    "glow": {
      "zh": "赛博电光外发光",
      "ja": "発光"
    },
    "marker": {
      "zh": "马克笔荧光底衬",
      "ja": "マーカー"
    },
    "underline": {
      "zh": "底部强化横下划线",
      "ja": "下線"
    },
    "strike": {
      "zh": "居中横穿删除线",
      "ja": "取り消し線"
    },
    "boxed": {
      "zh": "方框内嵌密封",
      "ja": "箱組"
    },
    "gradientV": {
      "zh": "垂直线性双色渐变",
      "ja": "縦グラデ"
    },
    "splitColor": {
      "zh": "上下双色平分切割",
      "ja": "上下二色"
    },
    "halftone": {
      "zh": "报刊网点半色调",
      "ja": "網点"
    },
    "stripes": {
      "zh": "斜向斑马斜纹填充",
      "ja": "ストライプ"
    },
    "hatch": {
      "zh": "细密排线阴影剖面",
      "ja": "斜線"
    },
    "dotted": {
      "zh": "虚线点阵外边缘",
      "ja": "点線輪郭"
    },
    "alternate": {
      "zh": "字符奇偶双色交错",
      "ja": "交互色"
    },
    "italic": {
      "zh": "动感斜体倾斜",
      "ja": "斜体"
    },
    "wide": {
      "zh": "横向压扁平体",
      "ja": "平体"
    },
    "tall": {
      "zh": "纵向拔高长体",
      "ja": "長体"
    },
    "echoOutline": {
      "zh": "回声轮廓外扩延展",
      "ja": "輪郭の残響"
    },
    "emphasisDots": {
      "zh": "文字着重着重号",
      "ja": "傍点"
    },
    "neonOutline": {
      "zh": "霓虹灯管",
      "ja": "霓虹灯管"
    },
    "chrome": {
      "zh": "镀铬",
      "ja": "镀铬"
    },
    "rainbow": {
      "zh": "彩虹色",
      "ja": "彩虹色"
    },
    "glitchSplit": {
      "zh": "色版错位",
      "ja": "色版错位"
    },
    "shadowStack": {
      "zh": "多重阴影",
      "ja": "多重阴影"
    },
    "stencilGap": {
      "zh": "镂空字",
      "ja": "镂空字"
    },
    "waterline": {
      "zh": "水位",
      "ja": "水位"
    },
    "karaoke": {
      "zh": "卡拉 OK",
      "ja": "卡拉 OK"
    },
    "sizeWave": {
      "zh": "大小节奏",
      "ja": "大小节奏"
    },
    "rotateAlt": {
      "zh": "摇摆字",
      "ja": "摇摆字"
    },
    "baselineShift": {
      "zh": "高低错落",
      "ja": "高低错落"
    },
    "fauxBold": {
      "zh": "超粗",
      "ja": "超粗"
    },
    "circled": {
      "zh": "圆圈字",
      "ja": "圆圈字"
    },
    "bracketsQuote": {
      "zh": "引号",
      "ja": "引号"
    },
    "reflection": {
      "zh": "倒影",
      "ja": "倒影"
    },
    "inline": {
      "zh": "内框线",
      "ja": "内框线"
    },
    "sticker": {
      "zh": "贴纸描边",
      "ja": "贴纸描边"
    },
    "gradientSweep": {
      "zh": "光泽扫过",
      "ja": "光泽扫过"
    },
    "kerningWide": {
      "zh": "宽字距",
      "ja": "宽字距"
    },
    "monoGrid": {
      "zh": "稿纸风",
      "ja": "稿纸风"
    },
    "outlineOffset": {
      "zh": "错位空心字",
      "ja": "错位空心字"
    },
    "toneShadow": {
      "zh": "网点阴影",
      "ja": "网点阴影"
    },
    "fadeChars": {
      "zh": "余韵",
      "ja": "余韵"
    },
    "cutShift": {
      "zh": "切割错位",
      "ja": "切割错位"
    },
    "focusPull": {
      "zh": "模糊移焦",
      "ja": "模糊移焦"
    },
    "spotChar": {
      "zh": "单字标记",
      "ja": "单字标记"
    },
    "ransom": {
      "zh": "剪贴字",
      "ja": "剪贴字"
    },
    "hrInkBleed": {
      "zh": "Bleeding Ink",
      "ja": "Bleeding Ink"
    },
    "hrEroded": {
      "zh": "Eroded",
      "ja": "Eroded"
    },
    "hrRedact": {
      "zh": "Redacted",
      "ja": "Redacted"
    },
    "hrDoubleExp": {
      "zh": "Double Exposure",
      "ja": "Double Exposure"
    },
    "tyHollowKey": {
      "zh": "Hollow Key Glyph",
      "ja": "Hollow Key Glyph"
    },
    "tyHeadRules": {
      "zh": "Head & Foot Rules",
      "ja": "Head & Foot Rules"
    },
    "tyHeadBig": {
      "zh": "Large Initial",
      "ja": "Large Initial"
    },
    "tyIndexSup": {
      "zh": "Glyph Numbers",
      "ja": "Glyph Numbers"
    },
    "knWordScale": {
      "zh": "Big and Small Words",
      "ja": "Big and Small Words"
    },
    "knWordPlate": {
      "zh": "Word Knockout",
      "ja": "Word Knockout"
    }
  },
  "bg": {
    "none": {
      "zh": "纯色极简单色底",
      "ja": "無地"
    },
    "sunburst": {
      "zh": "太阳芒射速度线",
      "ja": "放射"
    },
    "concentric": {
      "zh": "同心多层圆环",
      "ja": "同心円"
    },
    "halftoneFade": {
      "zh": "网点渐变半色调",
      "ja": "網点グラデ"
    },
    "bigStripes": {
      "zh": "巨幅斜向粗宽条带",
      "ja": "大きな斜線"
    },
    "splitV": {
      "zh": "左右垂直对半双色",
      "ja": "左右二色"
    },
    "splitH": {
      "zh": "上下水平对半双色",
      "ja": "上下二色"
    },
    "splitDiag": {
      "zh": "45度角对角双色分割",
      "ja": "斜め二色"
    },
    "gradientSweep": {
      "zh": "扫光平滑渐变",
      "ja": "グラデ"
    },
    "spotlight": {
      "zh": "聚光灯暗角光束",
      "ja": "スポットライト"
    },
    "tvBars": {
      "zh": "电视播控测试彩条",
      "ja": "テレビの帯"
    },
    "checker": {
      "zh": "棋盘格地砖阵列",
      "ja": "市松"
    },
    "bigChar": {
      "zh": "巨幅半透底纹汉字",
      "ja": "巨大文字"
    },
    "speedLines": {
      "zh": "热血动漫集中速度线",
      "ja": "集中線"
    },
    "scanBars": {
      "zh": "光栅电视扫描横条",
      "ja": "走査線の帯"
    },
    "dotGrid": {
      "zh": "工程点阵十字矩阵",
      "ja": "ドット格子"
    },
    "retroGrid": {
      "zh": "80s复古透视地网",
      "ja": "レトロ格子"
    },
    "bokehBg": {
      "zh": "大光圈虚焦漫反射斑",
      "ja": "ボケ玉"
    },
    "particlesBg": {
      "zh": "漫天浮动上升微粒",
      "ja": "舞い上がる粒"
    },
    "ripples": {
      "zh": "水波同心涟漪波纹",
      "ja": "波紋"
    },
    "polka": {
      "zh": "复古波尔卡大圆点",
      "ja": "水玉"
    },
    "eqBars": {
      "zh": "音频频谱背景柱",
      "ja": "背景イコライザー"
    },
    "borderFrame": {
      "zh": "四周封闭粗相框",
      "ja": "太枠"
    },
    "letterbox": {
      "zh": "宽银幕电影遮幅",
      "ja": "シネスコ帯"
    },
    "noiseField": {
      "zh": "柏林噪波流动场",
      "ja": "ノイズの揺らぎ"
    },
    "rettouStreetDecor": {
      "zh": "列岛街头装潢",
      "ja": "劣等街頭装飾"
    },
    "auroraRibbons": {
      "zh": "极光",
      "ja": "极光"
    },
    "meshBlobs": {
      "zh": "网格渐变",
      "ja": "网格渐变"
    },
    "duotoneSweep": {
      "zh": "双色扫动",
      "ja": "双色扫动"
    },
    "horizonGlow": {
      "zh": "行星边缘",
      "ja": "行星边缘"
    },
    "seigaiha": {
      "zh": "青海波",
      "ja": "青海波"
    },
    "asanoha": {
      "zh": "麻叶纹",
      "ja": "麻叶纹"
    },
    "houndstooth": {
      "zh": "千鸟格",
      "ja": "千鸟格"
    },
    "herringbone": {
      "zh": "人字纹",
      "ja": "人字纹"
    },
    "argyle": {
      "zh": "菱格纹",
      "ja": "菱格纹"
    },
    "tartan": {
      "zh": "苏格兰格纹",
      "ja": "苏格兰格纹"
    },
    "chevron": {
      "zh": "V 形纹",
      "ja": "V 形纹"
    },
    "isoCubes": {
      "zh": "立方体",
      "ja": "立方体"
    },
    "hexGrid": {
      "zh": "六角网格",
      "ja": "六角网格"
    },
    "triTess": {
      "zh": "三角马赛克",
      "ja": "三角马赛克"
    },
    "moire": {
      "zh": "摩尔纹",
      "ja": "摩尔纹"
    },
    "squareTunnel": {
      "zh": "方形隧道",
      "ja": "方形隧道"
    },
    "spiralArms": {
      "zh": "漩涡",
      "ja": "漩涡"
    },
    "topoLines": {
      "zh": "等高线",
      "ja": "等高线"
    },
    "ridgePlot": {
      "zh": "山脊线图",
      "ja": "山脊线图"
    },
    "starfield": {
      "zh": "星空",
      "ja": "星空"
    },
    "nightMoon": {
      "zh": "月夜",
      "ja": "月夜"
    },
    "skyline": {
      "zh": "街景",
      "ja": "街景"
    },
    "sunsetSun": {
      "zh": "夕阳",
      "ja": "夕阳"
    },
    "oceanWaves": {
      "zh": "海浪",
      "ja": "海浪"
    },
    "rainWindow": {
      "zh": "雨窗",
      "ja": "雨窗"
    },
    "snowLayers": {
      "zh": "雪",
      "ja": "雪"
    },
    "fireworks": {
      "zh": "烟火",
      "ja": "烟火"
    },
    "cloudLayers": {
      "zh": "云",
      "ja": "云"
    },
    "mountains": {
      "zh": "山峦",
      "ja": "山峦"
    },
    "filmStrip": {
      "zh": "胶片",
      "ja": "胶片"
    },
    "vhsBand": {
      "zh": "VHS 噪点",
      "ja": "VHS 噪点"
    },
    "tornPaper": {
      "zh": "撕纸",
      "ja": "撕纸"
    },
    "godRays": {
      "zh": "光芒",
      "ja": "光芒"
    },
    "vignettePulse": {
      "zh": "彩色暗角",
      "ja": "彩色暗角"
    },
    "kaleidoscope": {
      "zh": "万花筒",
      "ja": "万花筒"
    },
    "marble": {
      "zh": "大理石",
      "ja": "大理石"
    },
    "paperCut": {
      "zh": "剪纸",
      "ja": "剪纸"
    },
    "hrFailingLamp": {
      "zh": "Failing Lamp",
      "ja": "Failing Lamp"
    },
    "hrCorridor": {
      "zh": "Dark Corridor",
      "ja": "Dark Corridor"
    },
    "hrMold": {
      "zh": "Spreading Stains",
      "ja": "Spreading Stains"
    },
    "hrDeadTrees": {
      "zh": "Dead Forest",
      "ja": "Dead Forest"
    }
  },
  "cam": {
    "push": {
      "zh": "缓速景深向前推焦",
      "ja": "ゆっくり寄る"
    },
    "pullOut": {
      "zh": "景深缓缓向外拉远",
      "ja": "引き"
    },
    "panL": {
      "zh": "镜头向左摇镜头 (Pan Left)",
      "ja": "左パン"
    },
    "panR": {
      "zh": "镜头向右摇镜头 (Pan Right)",
      "ja": "右パン"
    },
    "tiltUp": {
      "zh": "仰角向上摇移 (Tilt Up)",
      "ja": "ティルト"
    },
    "dutch": {
      "zh": "倾斜荷兰角运镜 (Dutch Angle)",
      "ja": "ダッチ"
    },
    "handheld": {
      "zh": "真实手持微晃动态 (Handheld)",
      "ja": "手持ち"
    },
    "beatPunch": {
      "zh": "强拍重击急剧冲撞 (Beat Punch)",
      "ja": "拍でズーム"
    },
    "whipIn": {
      "zh": "极速横甩镜头进焦 (Whip Pan)",
      "ja": "ホイップイン"
    },
    "crashZoom": {
      "zh": "激进急推特写 (Crash Zoom)",
      "ja": "クラッシュズーム"
    },
    "bounce": {
      "zh": "垂直轻快弹震 (Bounce)",
      "ja": "バウンス"
    },
    "roll": {
      "zh": "镜头轴向连续旋转 (Roll)",
      "ja": "ロール"
    },
    "driftDiag": {
      "zh": "斜向对角漂移运镜",
      "ja": "斜めドリフト"
    },
    "shakeHard": {
      "zh": "剧烈震颤冲屏 (Shake)",
      "ja": "強い揺れ"
    },
    "dollyIn": {
      "zh": "平滑轨道推车推镜 (Dolly In)",
      "ja": "ドリー"
    },
    "stepZoom": {
      "zh": "阶梯式三段顿挫推焦",
      "ja": "段階ズーム"
    },
    "orbitDrift": {
      "zh": "环绕",
      "ja": "环绕"
    },
    "barrelRoll": {
      "zh": "桶滚",
      "ja": "桶滚"
    },
    "pendulumSway": {
      "zh": "钟摆",
      "ja": "钟摆"
    },
    "focusIn": {
      "zh": "对焦",
      "ja": "对焦"
    },
    "rackFocus": {
      "zh": "失焦",
      "ja": "失焦"
    },
    "earthquake": {
      "zh": "地震",
      "ja": "地震"
    },
    "floatNoise": {
      "zh": "漂浮",
      "ja": "漂浮"
    },
    "vertigo": {
      "zh": "晕眩变焦",
      "ja": "晕眩变焦"
    },
    "tiltDown": {
      "zh": "镜头下摇",
      "ja": "镜头下摇"
    },
    "spiralIn": {
      "zh": "漩涡变焦",
      "ja": "漩涡变焦"
    },
    "snapPan": {
      "zh": "快速横摇",
      "ja": "快速横摇"
    },
    "jelly": {
      "zh": "果冻晃动",
      "ja": "果冻晃动"
    },
    "hrNervous": {
      "zh": "Frightened Handheld",
      "ja": "Frightened Handheld"
    },
    "hrDutchSnap": {
      "zh": "Sudden Tilt",
      "ja": "Sudden Tilt"
    },
    "knReadPan": {
      "zh": "Reading Pan",
      "ja": "Reading Pan"
    },
    "knTiltKick": {
      "zh": "Tilt Kick",
      "ja": "Tilt Kick"
    },
    "knCardFlip": {
      "zh": "Card Flip",
      "ja": "Card Flip"
    },
    "knShearKick": {
      "zh": "Shear Kick",
      "ja": "Shear Kick"
    },
    "knJumpCut": {
      "zh": "Jump Cut",
      "ja": "Jump Cut"
    },
    "knRushIn": {
      "zh": "Rush In",
      "ja": "Rush In"
    }
  },
  "fx": {
    "chroma": {
      "zh": "RGB色像差色散脉冲",
      "ja": "色ズレの跳ね"
    },
    "shake": {
      "zh": "画面全域剧烈抖动",
      "ja": "揺れ"
    },
    "slice": {
      "zh": "水平信号切片撕裂",
      "ja": "スライスグリッチ"
    },
    "block": {
      "zh": "数据块状马赛克故障",
      "ja": "ブロックグリッチ"
    },
    "invert": {
      "zh": "高能黑白反相闪烁",
      "ja": "反転"
    },
    "flash": {
      "zh": "击打高能纯白闪屏",
      "ja": "フラッシュ"
    },
    "zoom": {
      "zh": "径向变焦冲击模糊",
      "ja": "ズームブラー"
    },
    "mosaic": {
      "zh": "动态马赛克像素化",
      "ja": "モザイク"
    },
    "panelWipe": {
      "zh": "挡板面板划过转场",
      "ja": "パネルワイプ"
    },
    "irisTrans": {
      "zh": "镜头光圈圆形收缩",
      "ja": "アイリス"
    },
    "doors": {
      "zh": "双扇大门对开过渡",
      "ja": "扉"
    },
    "blindsTrans": {
      "zh": "百叶折叠切场",
      "ja": "ブラインド"
    },
    "rgbSplit": {
      "zh": "红绿蓝三原色分离",
      "ja": "RGB分離"
    },
    "smear": {
      "zh": "动态横向涂抹拖影",
      "ja": "横スミア"
    },
    "vhsRoll": {
      "zh": "老式录像带断带滚屏",
      "ja": "VHSロール"
    },
    "trackingNoise": {
      "zh": "磁头寻迹雪花噪波",
      "ja": "トラッキングノイズ"
    },
    "mirrorFlash": {
      "zh": "水平镜像对称爆闪",
      "ja": "ミラー"
    },
    "strobe": {
      "zh": "高频极速电子频闪",
      "ja": "ストロボ"
    },
    "posterize": {
      "zh": "色调色阶断层分离",
      "ja": "ポスタリゼ"
    },
    "hueShift": {
      "zh": "全色相环极速旋转",
      "ja": "色相シフト"
    },
    "tileShift": {
      "zh": "方块瓦片错位错动",
      "ja": "タイルずらし"
    },
    "filmBurn": {
      "zh": "老胶片过曝灼烧破损",
      "ja": "フィルム焼け"
    },
    "whipBlur": {
      "zh": "极速横甩动态模糊",
      "ja": "ホイップブラー"
    },
    "blackFrame": {
      "zh": "单帧纯黑场呼吸停顿",
      "ja": "黒コマ"
    },
    "whiteFrame": {
      "zh": "单帧纯白闪高能切点",
      "ja": "白コマ"
    },
    "gridRepeat": {
      "zh": "四分屏画面阵列镜像",
      "ja": "画面分割"
    },
    "waveWarp": {
      "zh": "正弦波浪扭曲失真",
      "ja": "波ゆがみ"
    },
    "pixelDrift": {
      "zh": "像素粒子随机漂移",
      "ja": "ピクセルずれ"
    },
    "zoomPunch": {
      "zh": "冲击波瞬间放大弹震",
      "ja": "ズームパンチ"
    },
    "lightSweep": {
      "zh": "变形镜头横向掠光",
      "ja": "光の筋"
    },
    "crtOff": {
      "zh": "显像管关机瞬间聚成光点",
      "ja": "ブラウン管オフ"
    },
    "splitSlide": {
      "zh": "上下对半错开平移",
      "ja": "上下スライド"
    },
    "radialChroma": {
      "zh": "放射色差",
      "ja": "放射色差"
    },
    "bloomFlash": {
      "zh": "光晕",
      "ja": "光晕"
    },
    "bulge": {
      "zh": "鱼眼",
      "ja": "鱼眼"
    },
    "pixelSort": {
      "zh": "像素排序",
      "ja": "像素排序"
    },
    "interlace": {
      "zh": "交错扫描",
      "ja": "交错扫描"
    },
    "macroBlock": {
      "zh": "区块噪点",
      "ja": "区块噪点"
    },
    "halftone": {
      "zh": "网点",
      "ja": "网点"
    },
    "duotone": {
      "zh": "双色调",
      "ja": "双色调"
    },
    "ditherBit": {
      "zh": "1 位抖动",
      "ja": "1 位抖动"
    },
    "rotateSnap": {
      "zh": "角度急转",
      "ja": "角度急转"
    },
    "echoFrames": {
      "zh": "残影回声",
      "ja": "残影回声"
    },
    "kaleido": {
      "zh": "万花筒",
      "ja": "万花筒"
    },
    "bandInvert": {
      "zh": "带状反转",
      "ja": "带状反转"
    },
    "lightRays": {
      "zh": "光芒",
      "ja": "光芒"
    },
    "anamorphic": {
      "zh": "横向光斑",
      "ja": "横向光斑"
    },
    "heartbeat": {
      "zh": "心跳",
      "ja": "心跳"
    },
    "tvStatic": {
      "zh": "雪花噪点",
      "ja": "雪花噪点"
    },
    "dustScratches": {
      "zh": "胶片划痕",
      "ja": "胶片划痕"
    },
    "filmAdvance": {
      "zh": "胶片滚动",
      "ja": "胶片滚动"
    },
    "perspectiveTilt": {
      "zh": "透视摇晃",
      "ja": "透视摇晃"
    },
    "ripple": {
      "zh": "涟漪",
      "ja": "涟漪"
    },
    "focusLines": {
      "zh": "集中线",
      "ja": "集中线"
    },
    "speedLines": {
      "zh": "速度线",
      "ja": "速度线"
    },
    "starGlint": {
      "zh": "星芒闪光",
      "ja": "星芒闪光"
    },
    "colorBars": {
      "zh": "彩条",
      "ja": "彩条"
    },
    "zoomStutter": {
      "zh": "连续缩放",
      "ja": "连续缩放"
    },
    "negativeRing": {
      "zh": "反转圆环",
      "ja": "反转圆环"
    },
    "edgeDetect": {
      "zh": "边缘侦测",
      "ja": "边缘侦测"
    },
    "shatter": {
      "zh": "玻璃碎裂",
      "ja": "玻璃碎裂"
    },
    "defocus": {
      "zh": "失焦",
      "ja": "失焦"
    },
    "snapshot": {
      "zh": "快门",
      "ja": "快门"
    },
    "squash": {
      "zh": "伸缩",
      "ja": "伸缩"
    },
    "scanBar": {
      "zh": "扫描",
      "ja": "扫描"
    },
    "loopScroll": {
      "zh": "横向循环",
      "ja": "横向循环"
    },
    "hrSubliminal": {
      "zh": "Subliminal",
      "ja": "Subliminal"
    },
    "hrSignalLoss": {
      "zh": "Signal Loss",
      "ja": "Signal Loss"
    },
    "hrPassingShadow": {
      "zh": "Passing Shadow",
      "ja": "Passing Shadow"
    }
  },
  "trans": {
    "wipe": {
      "zh": "边缘擦除",
      "ja": "边缘擦除"
    },
    "diagonalWipe": {
      "zh": "斜带擦除",
      "ja": "斜带擦除"
    },
    "clockWipe": {
      "zh": "时钟擦除",
      "ja": "时钟擦除"
    },
    "irisOpen": {
      "zh": "光圈开启",
      "ja": "光圈开启"
    },
    "pushSlide": {
      "zh": "推移",
      "ja": "推移"
    },
    "cover": {
      "zh": "覆盖",
      "ja": "覆盖"
    },
    "uncover": {
      "zh": "揭开",
      "ja": "揭开"
    },
    "zoomThrough": {
      "zh": "穿越缩放",
      "ja": "穿越缩放"
    },
    "doorsOpen": {
      "zh": "对开门",
      "ja": "对开门"
    },
    "blinds": {
      "zh": "百叶窗转场",
      "ja": "百叶窗转场"
    },
    "checker": {
      "zh": "棋盘格转场",
      "ja": "棋盘格转场"
    },
    "blockDissolve": {
      "zh": "方块崩解",
      "ja": "方块崩解"
    },
    "whipPan": {
      "zh": "急甩横摇",
      "ja": "急甩横摇"
    },
    "spinOut": {
      "zh": "旋转转出",
      "ja": "旋转转出"
    },
    "inkBlob": {
      "zh": "墨渍",
      "ja": "墨渍"
    },
    "shatterTiles": {
      "zh": "磁砖崩落",
      "ja": "磁砖崩落"
    },
    "sliceShift": {
      "zh": "长条错位",
      "ja": "长条错位"
    },
    "cubeTurn": {
      "zh": "立方体",
      "ja": "立方体"
    },
    "flashCross": {
      "zh": "闪光转场",
      "ja": "闪光转场"
    },
    "pixelate": {
      "zh": "马赛克转场",
      "ja": "马赛克转场"
    },
    "hrStaticCut": {
      "zh": "Static Cut",
      "ja": "Static Cut"
    },
    "hrBlink": {
      "zh": "Blink",
      "ja": "Blink"
    },
    "tyRuleWipe": {
      "zh": "Ruled Line Wipe",
      "ja": "Ruled Line Wipe"
    },
    "tyGridCells": {
      "zh": "Grid Cell Fill",
      "ja": "Grid Cell Fill"
    },
    "knCornerSwing": {
      "zh": "Corner Swing",
      "ja": "Corner Swing"
    },
    "knStutterCut": {
      "zh": "Stutter Cut",
      "ja": "Stutter Cut"
    },
    "knStripSlam": {
      "zh": "Strip Slam",
      "ja": "Strip Slam"
    }
  }
};



J.techName = (group, key) => {
  if (!key) return '';
  const lang = (J.getLang && J.getLang()) || 'zh';
  const grp = J.TECH_NAMES && J.TECH_NAMES[group];
  if (grp && grp[key]) {
    const val = lang === 'zh' ? grp[key].zh : grp[key].ja;
    if (val) return val;
  }
  if (J.registry) {
    try {
      const reg = J.registry(group);
      if (reg && reg[key] && reg[key].name) return reg[key].name;
    } catch (e) {}
  }
  return key;
};

})();
