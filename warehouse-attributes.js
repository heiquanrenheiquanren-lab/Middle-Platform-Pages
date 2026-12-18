(function () {
  const TYPE_ORDER = Object.freeze(['海外仓', '自营仓', '平台仓', '物流中转仓', '供应商仓']);
  const FLOW_EXCLUDED_TYPES = new Set(['平台仓']);
  const THREE_LEVEL_TYPES = new Set(['海外仓', '平台仓']);
  const SUBGROUP_LABEL = Object.freeze({ '海外仓': '服务商', '平台仓': '关联平台' });

  const normalizeType = (rawType) => (rawType === '物流商仓' ? '物流中转仓' : rawType || '');

  // 仓库主数据目录（同级内部按固定业务常用优先级 priority 升序排列；停用仓库默认在级联筛选中隐藏；country 对齐【仓库管理】40 国标准枚举）
  const catalog = Object.freeze([
    // 1. 海外仓（三级：海外仓 -> 服务商 -> 具体仓库）
    { name: '跨跃猫美西一件代发仓 美西洛杉矶仓', shortName: '跨跃猫美西洛杉矶仓', code: 'USLA02', country: '美国（US）', rawType: '海外仓', subGroup: '跨跃猫', groupOrder: 1, priority: 1, status: '启用' },
    { name: '跨越美国洛杉矶仓', shortName: '跨越洛杉矶仓', code: 'KY-LAX-01', country: '美国（US）', rawType: '海外仓', subGroup: '跨跃猫', groupOrder: 1, priority: 2, status: '启用' },
    { name: '跨跃猫美西一件代发仓 纽约仓', shortName: '跨跃猫纽约仓', code: 'KYMWMS_NY01', country: '美国（US）', rawType: '海外仓', subGroup: '跨跃猫', groupOrder: 1, priority: 3, status: '启用' },
    { name: '跨跃猫美西一件代发仓 多伦多3仓', shortName: '跨跃猫多伦多3仓', code: 'CAON03-KYM-01', country: '加拿大（CA）', rawType: '海外仓', subGroup: '跨跃猫', groupOrder: 1, priority: 4, status: '启用' },
    { name: '跨跃猫美西一件代发仓 德国2仓', shortName: '跨跃猫德国2仓', code: 'DGHB-KYM-01', country: '德国（DE）', rawType: '海外仓', subGroup: '跨跃猫', groupOrder: 1, priority: 5, status: '启用' },
    { name: '盘古H097-波兰A2仓', shortName: '波兰A2仓', code: 'PHG097-PLA2', country: '波兰（PL）', rawType: '海外仓', subGroup: '跨跃猫', groupOrder: 1, priority: 6, status: '启用' },
    { name: '万邑通 USWC Warehouse', shortName: '万邑通美西仓', code: 'USLA-WYT-01', country: '美国（US）', rawType: '海外仓', subGroup: '万邑通', groupOrder: 2, priority: 1, status: '启用' },
    { name: '万邑通 USNJ2 Warehouse', shortName: '万邑通美东新泽西仓', code: 'USNJ2-WYT-01', country: '美国（US）', rawType: '海外仓', subGroup: '万邑通', groupOrder: 2, priority: 2, status: '启用' },
    { name: '万邑通 USKY5 Warehouse', shortName: '万邑通美中肯塔基仓', code: 'USKY5-WYT-01', country: '美国（US）', rawType: '海外仓', subGroup: '万邑通', groupOrder: 2, priority: 3, status: '启用' },
    { name: '万邑通DEBR2 Warehouse', shortName: '万邑通德国不来梅仓', code: 'DEBR2-WYT-01', country: '德国（DE）', rawType: '海外仓', subGroup: '万邑通', groupOrder: 2, priority: 4, status: '启用' },
    { name: '4PX-法国巴黎2仓', shortName: '法国巴黎2仓', code: '4PX-FR', country: '法国（FR）', rawType: '海外仓', subGroup: '4PX', groupOrder: 3, priority: 1, status: '启用' },

    // 2. 自营仓（二级：自营仓 -> 具体仓库）
    { name: '坪山自营仓', shortName: '坪山总仓', code: 'SZ-PS01', country: '中国（CN）', rawType: '自营仓', subGroup: '', groupOrder: 1, priority: 1, status: '启用' },
    { name: '耗材仓-东莞2号', shortName: '东莞2号耗材仓', code: 'DG-HC02', country: '中国（CN）', rawType: '自营仓', subGroup: '', groupOrder: 1, priority: 2, status: '启用' },

    // 3. 平台仓（三级：平台仓 -> 平台 -> 具体仓库；库存流水自动排除）
    { name: '亚马逊ONT8仓', shortName: '美西ONT8仓', code: 'ONT8', country: '美国（US）', rawType: '平台仓', subGroup: 'Amazon', groupOrder: 1, priority: 1, status: '启用' },
    { name: '亚马逊LAS1仓', shortName: '美西LAS1仓', code: 'LAS1', country: '美国（US）', rawType: '平台仓', subGroup: 'Amazon', groupOrder: 1, priority: 2, status: '启用' },
    { name: 'AE平台仓波兰1仓', shortName: 'AE波兰1仓', code: 'SMT-AEPL-GFC', country: '波兰（PL）', rawType: '平台仓', subGroup: 'AliExpress', groupOrder: 2, priority: 1, status: '启用' },
    { name: 'AE平台仓法国1仓', shortName: 'AE法国1仓', code: 'SMT-AEFR-GFC', country: '法国（FR）', rawType: '平台仓', subGroup: 'AliExpress', groupOrder: 2, priority: 2, status: '启用' },
    { name: 'Temu09-全托管平台仓', shortName: 'Temu09仓', code: 'Temu09', country: '中国（CN）', rawType: '平台仓', subGroup: 'Temu', groupOrder: 3, priority: 1, status: '启用' },

    // 4. 物流中转仓（二级：物流中转仓 -> 具体仓库；含主数据「物流商仓」统一归入）
    { name: '跨跃猫物流仓', shortName: '跨跃猫深圳中转仓', code: 'CNSZ-KYM-01', country: '中国（CN）', rawType: '物流中转仓', subGroup: '', groupOrder: 1, priority: 1, status: '启用' },
    { name: '美通物流中转仓', shortName: '美通中转仓', code: 'MT-US-001', country: '中国（CN）', rawType: '物流中转仓', subGroup: '', groupOrder: 1, priority: 2, status: '启用' },
    { name: '元速跨境物流中转仓', shortName: '元速中转仓', code: 'YS-US-002', country: '中国（CN）', rawType: '物流中转仓', subGroup: '', groupOrder: 1, priority: 3, status: '启用' },
    { name: '顺丰华南物流商仓', shortName: '顺丰物流仓', code: 'SF-SZ-003', country: '中国（CN）', rawType: '物流商仓', subGroup: '', groupOrder: 1, priority: 4, status: '启用' },

    // 5. 供应商仓（二级：供应商仓 -> 具体仓库）
    { name: 'JASIC 精密供应商仓', shortName: '佳士精密仓', code: 'JS-SZ-001', country: '中国（CN）', rawType: '供应商仓', subGroup: '', groupOrder: 1, priority: 1, status: '启用' },
    { name: '深圳市华英科技有限公司', shortName: '华英科技仓', code: 'HY-SZ-001', country: '中国（CN）', rawType: '供应商仓', subGroup: '', groupOrder: 1, priority: 2, status: '启用' },
    { name: '梧州供应商仓', shortName: '梧州仓', code: 'WZ-GX-001', country: '中国（CN）', rawType: '供应商仓', subGroup: '', groupOrder: 1, priority: 3, status: '启用' },
    { name: '台州华熙灯饰有限公司', shortName: '华熙灯饰仓', code: 'TZ-ZJ-001', country: '中国（CN）', rawType: '供应商仓', subGroup: '', groupOrder: 1, priority: 4, status: '启用' },
    { name: '宁波测试供应商仓', shortName: '宁波测试仓', code: 'NB-TEST-001', country: '中国（CN）', rawType: '供应商仓', subGroup: '', groupOrder: 1, priority: 5, status: '启用' },
    { name: '供应商仓-深圳焊材仓', shortName: '深圳焊材仓', code: 'SUP-SZ01', country: '中国（CN）', rawType: '供应商仓', subGroup: '', groupOrder: 1, priority: 99, status: '停用' }
  ].map((item) => {
    const type = normalizeType(item.rawType);
    return Object.freeze({
      ...item,
      type,
      value: item.name,
      label: `${item.name}（${item.code}）`
    });
  }));

  const byNameMap = {};
  const codesMap = {};
  const countriesMap = {};
  const itemByName = {};
  catalog.forEach((item) => {
    byNameMap[item.name] = item.type;
    codesMap[item.name] = item.code;
    countriesMap[item.name] = item.country || '';
    itemByName[item.name] = item;
  });

  const values = TYPE_ORDER;
  const byName = Object.freeze(byNameMap);
  const codes = Object.freeze(codesMap);
  const countries = Object.freeze(countriesMap);

  // 【仓库管理 V2.1】40 国标准枚举按 5 大地区分组（常用核心国家置顶，完整覆盖全部 40 国）
  const COUNTRY_REGION_GROUPS = Object.freeze([
    Object.freeze({
      region: '美洲',
      label: '美洲',
      items: Object.freeze([
        { label: '美国（US）', en: 'United States' },
        { label: '加拿大（CA）', en: 'Canada' },
        { label: '墨西哥（MX）', en: 'Mexico' },
        { label: '巴西（BR）', en: 'Brazil' },
        { label: '阿根廷（AR）', en: 'Argentina' }
      ])
    }),
    Object.freeze({
      region: '欧洲',
      label: '欧洲',
      items: Object.freeze([
        { label: '英国（GB）', en: 'United Kingdom' },
        { label: '德国（DE）', en: 'Germany' },
        { label: '法国（FR）', en: 'France' },
        { label: '意大利（IT）', en: 'Italy' },
        { label: '西班牙（ES）', en: 'Spain' },
        { label: '波兰（PL）', en: 'Poland' },
        { label: '荷兰（NL）', en: 'Netherlands' },
        { label: '瑞典（SE）', en: 'Sweden' },
        { label: '比利时（BE）', en: 'Belgium' },
        { label: '奥地利（AT）', en: 'Austria' },
        { label: '瑞士（CH）', en: 'Switzerland' },
        { label: '丹麦（DK）', en: 'Denmark' },
        { label: '挪威（NO）', en: 'Norway' },
        { label: '芬兰（FI）', en: 'Finland' },
        { label: '葡萄牙（PT）', en: 'Portugal' },
        { label: '爱尔兰（IE）', en: 'Ireland' },
        { label: '俄罗斯（RU）', en: 'Russia' }
      ])
    }),
    Object.freeze({
      region: '亚洲',
      label: '亚洲',
      items: Object.freeze([
        { label: '中国（CN）', en: 'China' },
        { label: '日本（JP）', en: 'Japan' },
        { label: '韩国（KR）', en: 'South Korea' },
        { label: '新加坡（SG）', en: 'Singapore' },
        { label: '马来西亚（MY）', en: 'Malaysia' },
        { label: '泰国（TH）', en: 'Thailand' },
        { label: '越南（VN）', en: 'Vietnam' },
        { label: '菲律宾（PH）', en: 'Philippines' },
        { label: '印度尼西亚（ID）', en: 'Indonesia' },
        { label: '印度（IN）', en: 'India' }
      ])
    }),
    Object.freeze({
      region: '澳洲',
      label: '澳洲',
      items: Object.freeze([
        { label: '澳大利亚（AU）', en: 'Australia' },
        { label: '新西兰（NZ）', en: 'New Zealand' }
      ])
    }),
    Object.freeze({
      region: '中东与非洲',
      label: '中东与非洲',
      items: Object.freeze([
        { label: '阿联酋（AE）', en: 'United Arab Emirates' },
        { label: '沙特阿拉伯（SA）', en: 'Saudi Arabia' },
        { label: '土耳其（TR）', en: 'Turkey' },
        { label: '以色列（IL）', en: 'Israel' },
        { label: '南非（ZA）', en: 'South Africa' },
        { label: '埃及（EG）', en: 'Egypt' }
      ])
    })
  ].map((group) => Object.freeze({
    ...group,
    countries: Object.freeze(group.items.map((item) => item.label))
  })));
  const labelOf = (name) => {
    const item = itemByName[name];
    return item ? item.label : (codesMap[name] ? `${name}（${codesMap[name]}）` : String(name || ''));
  };

  function buildCascadeTree(scope = 'inventory-query', additionalWarehouses = []) {
    const isFlow = scope === 'inventory-flow';
    const activeItems = [...catalog.filter((item) => item.status === '启用'), ...additionalWarehouses]
      .filter((item) => !isFlow || !FLOW_EXCLUDED_TYPES.has(item.type));

    return TYPE_ORDER
      .filter((type) => !isFlow || !FLOW_EXCLUDED_TYPES.has(type))
      .map((type) => {
        const itemsOfType = activeItems.filter((item) => item.type === type);
        const hasSubGroup = THREE_LEVEL_TYPES.has(type);
        if (hasSubGroup) {
          const groupMap = new Map();
          itemsOfType.forEach((item) => {
            const key = item.subGroup || '其他';
            if (!groupMap.has(key)) {
              groupMap.set(key, { key, label: key, groupOrder: item.groupOrder || 99, warehouses: [] });
            }
            groupMap.get(key).warehouses.push(item);
          });
          const subGroups = Array.from(groupMap.values())
            .sort((a, b) => a.groupOrder - b.groupOrder)
            .map((group) => {
              const sortedWarehouses = group.warehouses.slice().sort((a, b) => a.priority - b.priority);
              return {
                key: group.key,
                label: group.label,
                warehouses: sortedWarehouses,
                leafValues: sortedWarehouses.map((w) => w.value)
              };
            });
          return {
            type,
            label: type,
            hasSubGroup: true,
            subGroupTitle: SUBGROUP_LABEL[type] || '二级分类',
            subGroups,
            warehouses: [],
            leafValues: subGroups.flatMap((g) => g.leafValues)
          };
        }
        const sortedWarehouses = itemsOfType.slice().sort((a, b) => a.priority - b.priority);
        return {
          type,
          label: type,
          hasSubGroup: false,
          subGroupTitle: '',
          subGroups: [],
          warehouses: sortedWarehouses,
          leafValues: sortedWarehouses.map((w) => w.value)
        };
      })
      .filter((group) => group.leafValues.length > 0);
  }

  function createWarehouseCascaderComponent() {
    if (!window.Vue) return null;
    const { defineComponent, ref, computed, watch, nextTick } = window.Vue;

    return defineComponent({
      name: 'WarehouseCascader',
      props: {
        modelValue: { type: Array, default: () => [] },
        scope: { type: String, default: 'inventory-query' },
        allowedTypes: { type: Array, default: () => [] },
        additionalWarehouses: { type: Array, default: () => [] },
        single: { type: Boolean, default: false },
        disabledValues: { type: Array, default: () => [] },
        disabledReason: { type: String, default: '' },
        placeholder: { type: String, default: '请选择仓库' }
      },
      emits: ['update:modelValue', 'change'],
      setup(props, { emit }) {
        const popoverVisible = ref(false);
        const hovering = ref(false);
        const searchKeyword = ref('');
        const searchInputRef = ref(null);
        const tree = computed(() => buildCascadeTree(props.scope, props.additionalWarehouses).filter((node) =>
          !props.allowedTypes.length || props.allowedTypes.includes(node.type)
        ));
        const activeType = ref(tree.value[0]?.type || '');
        const activeSubGroup = ref(tree.value[0]?.subGroups?.[0]?.key || '');

        const selectedList = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []));
        const selectedSet = computed(() => new Set(selectedList.value));
        const disabledSet = computed(() => new Set(props.disabledValues));

        const syncActiveToFirstSelected = () => {
          const first = selectedList.value[0];
          const matchedTypeNode = first
            ? tree.value.find((node) => node.leafValues.includes(first))
            : null;
          const targetTypeNode = matchedTypeNode || tree.value[0];
          if (!targetTypeNode) return;
          activeType.value = targetTypeNode.type;
          if (targetTypeNode.hasSubGroup) {
            const matchedSub = first
              ? targetTypeNode.subGroups.find((sg) => sg.leafValues.includes(first))
              : null;
            activeSubGroup.value = (matchedSub || targetTypeNode.subGroups[0])?.key || '';
          } else {
            activeSubGroup.value = '';
          }
        };

        watch(popoverVisible, (open) => {
          if (open) {
            searchKeyword.value = '';
            syncActiveToFirstSelected();
            nextTick(() => {
              searchInputRef.value?.focus?.();
            });
          }
        });

        const currentTypeNode = computed(() => tree.value.find((n) => n.type === activeType.value) || tree.value[0] || null);
        const currentSubGroupNode = computed(() => {
          const typeNode = currentTypeNode.value;
          if (!typeNode || !typeNode.hasSubGroup) return null;
          return typeNode.subGroups.find((sg) => sg.key === activeSubGroup.value) || typeNode.subGroups[0] || null;
        });
        const currentWarehouses = computed(() => {
          const typeNode = currentTypeNode.value;
          if (!typeNode) return [];
          return typeNode.hasSubGroup ? (currentSubGroupNode.value?.warehouses || []) : typeNode.warehouses;
        });

        const allSearchableLeaves = computed(() =>
          tree.value.flatMap((typeNode) => {
            if (typeNode.hasSubGroup) {
              return typeNode.subGroups.flatMap((sg) =>
                sg.warehouses.map((w) => ({
                  ...w,
                  pathText: `${typeNode.label} / ${sg.label}`,
                  searchText: `${typeNode.label} ${sg.label} ${w.name} ${w.code} ${w.shortName || ''}`.toLowerCase()
                }))
              );
            }
            return typeNode.warehouses.map((w) => ({
              ...w,
              pathText: typeNode.label,
              searchText: `${typeNode.label} ${w.name} ${w.code} ${w.shortName || ''}`.toLowerCase()
            }));
          })
        );

        const filteredLeaves = computed(() => {
          const kw = searchKeyword.value.trim().toLowerCase();
          if (!kw) return [];
          return allSearchableLeaves.value.filter((item) => item.searchText.includes(kw));
        });

        const updateSelection = (nextArray) => {
          const seen = new Set();
          const deduped = [];
          nextArray.forEach((val) => {
            if (val && !seen.has(val)) {
              seen.add(val);
              deduped.push(val);
            }
          });
          emit('update:modelValue', deduped);
          emit('change', deduped);
        };

        const countSelectedIn = (leafValues) => leafValues.reduce((acc, val) => acc + (selectedSet.value.has(val) ? 1 : 0), 0);
        const isGroupAllChecked = (leafValues) => leafValues.length > 0 && countSelectedIn(leafValues) === leafValues.length;
        const isGroupIndeterminate = (leafValues) => {
          const count = countSelectedIn(leafValues);
          return count > 0 && count < leafValues.length;
        };

        const toggleGroupValues = (leafValues) => {
          if (!leafValues.length) return;
          if (isGroupAllChecked(leafValues)) {
            const removeSet = new Set(leafValues);
            updateSelection(selectedList.value.filter((v) => !removeSet.has(v)));
          } else {
            updateSelection([...selectedList.value, ...leafValues]);
          }
        };

        const toggleLeaf = (val) => {
          if (disabledSet.value.has(val)) return;
          if (props.single) {
            updateSelection([val]);
            return;
          }
          if (selectedSet.value.has(val)) {
            updateSelection(selectedList.value.filter((v) => v !== val));
          } else {
            updateSelection([...selectedList.value, val]);
          }
        };

        const activateType = (typeNode) => {
          activeType.value = typeNode.type;
          if (typeNode.hasSubGroup) {
            if (!typeNode.subGroups.some((sg) => sg.key === activeSubGroup.value)) {
              activeSubGroup.value = typeNode.subGroups[0]?.key || '';
            }
          } else {
            activeSubGroup.value = '';
          }
        };

        const activateSubGroup = (sg) => {
          activeSubGroup.value = sg.key;
        };

        const clearAll = () => {
          updateSelection([]);
        };

        const removeFirstTag = () => {
          if (!selectedList.value.length) return;
          updateSelection(selectedList.value.slice(1));
        };

        const selectAllFiltered = () => {
          const valuesToAdd = filteredLeaves.value.map((item) => item.value);
          updateSelection([...selectedList.value, ...valuesToAdd]);
        };

        const selectedLabel = (value) => allSearchableLeaves.value.find((item) => item.value === value)?.label || labelOf(value);
        const firstSelectedLabel = computed(() => (selectedList.value.length ? selectedLabel(selectedList.value[0]) : ''));
        const restSelectedLabels = computed(() => selectedList.value.slice(1).map(selectedLabel));
        const showClearIcon = computed(() => hovering.value && selectedList.value.length > 0);

        return {
          popoverVisible,
          hovering,
          searchKeyword,
          searchInputRef,
          tree,
          activeType,
          activeSubGroup,
          selectedList,
          selectedSet,
          disabledSet,
          currentTypeNode,
          currentSubGroupNode,
          currentWarehouses,
          filteredLeaves,
          countSelectedIn,
          isGroupAllChecked,
          isGroupIndeterminate,
          toggleGroupValues,
          toggleLeaf,
          activateType,
          activateSubGroup,
          clearAll,
          removeFirstTag,
          selectAllFiltered,
          firstSelectedLabel,
          restSelectedLabels,
          showClearIcon
        };
      },
      template: `
        <el-popover
          v-model:visible="popoverVisible"
          trigger="click"
          placement="bottom-start"
          :width="654"
          :show-arrow="false"
          :offset="4"
          popper-class="wh-cascader-popper"
          teleported
        >
          <template #reference>
            <div
              class="wh-cascader-trigger"
              :class="{ 'is-focus': popoverVisible, 'has-value': selectedList.length > 0 }"
              tabindex="0"
              role="combobox"
              :aria-expanded="popoverVisible"
              :aria-label="placeholder"
              @mouseenter="hovering = true"
              @mouseleave="hovering = false"
              @keydown.enter.prevent="popoverVisible = !popoverVisible"
            >
              <div class="wh-cascader-trigger__content">
                <span v-if="!selectedList.length" class="wh-cascader-trigger__placeholder">{{ placeholder }}</span>
                <template v-else>
                  <span class="wh-cascader-tag wh-cascader-tag--primary" :title="firstSelectedLabel">
                    <span class="wh-cascader-tag__text">{{ firstSelectedLabel }}</span>
                    <button type="button" class="wh-cascader-tag__close" aria-label="移除所选仓库" @click.stop="removeFirstTag">×</button>
                  </span>
                  <el-tooltip v-if="restSelectedLabels.length" placement="top" effect="light">
                    <template #content>
                      <div class="wh-cascader-tooltip-list">
                        <div v-for="item in restSelectedLabels" :key="item">{{ item }}</div>
                      </div>
                    </template>
                    <span class="wh-cascader-tag wh-cascader-tag--count">+{{ restSelectedLabels.length }}</span>
                  </el-tooltip>
                </template>
              </div>
              <span class="wh-cascader-trigger__suffix">
                <button
                  v-if="showClearIcon"
                  type="button"
                  class="wh-cascader-trigger__clear"
                  aria-label="清空仓库筛选"
                  @click.stop="clearAll"
                >×</button>
                <svg v-else class="wh-cascader-trigger__arrow" :class="{ 'is-reverse': popoverVisible }" viewBox="0 0 1024 1024" aria-hidden="true">
                  <path d="M831.872 340.864 512 652.672 192.128 340.864a30.592 30.592 0 0 0-42.752 0 29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0-41.728 30.592 30.592 0 0 0-42.752 0z" fill="currentColor"></path>
                </svg>
              </span>
            </div>
          </template>

          <div class="wh-cascader-panel" :class="{'is-single':single}" @click.stop @keydown.esc.stop="popoverVisible = false">
            <div class="wh-cascader-search">
              <el-input
                ref="searchInputRef"
                v-model="searchKeyword"
                clearable
                placeholder="搜索仓库名称 / 仓库编码 / 简称 / 服务商..."
              ></el-input>
            </div>

            <div v-if="searchKeyword.trim()" class="wh-cascader-search-list">
              <template v-if="filteredLeaves.length">
                <div
                  v-for="item in filteredLeaves"
                  :key="item.value"
                  class="wh-cascader-search-item"
                  :class="{ 'is-checked': selectedSet.has(item.value), 'is-disabled': disabledSet.has(item.value) }"
                  :role="single ? 'radio' : 'checkbox'"
                  :aria-checked="selectedSet.has(item.value)"
                  :aria-disabled="disabledSet.has(item.value)"
                  :title="disabledSet.has(item.value) ? disabledReason : item.label"
                  :tabindex="disabledSet.has(item.value) ? -1 : 0"
                  @click.prevent="toggleLeaf(item.value)"
                  @keydown.enter.prevent="toggleLeaf(item.value)"
                  @keydown.space.prevent="toggleLeaf(item.value)"
                >
                  <span class="wh-check-box" :class="{ 'is-checked': selectedSet.has(item.value) }"></span>
                  <span class="wh-cascader-search-item__path">{{ item.pathText }}</span>
                  <span class="wh-cascader-search-item__name">{{ item.name }}<small v-if="item.code">（{{ item.code }}）</small></span>
                </div>
              </template>
              <div v-else class="wh-cascader-empty">未找到匹配的启用仓库</div>
            </div>

            <div v-else class="wh-cascader-columns" :class="{ 'is-two-cols': currentTypeNode && !currentTypeNode.hasSubGroup }">
              <div class="wh-cascader-col wh-cascader-col--type">
                <div class="wh-cascader-col__header">仓库类型</div>
                <div class="wh-cascader-col__list">
                  <div
                    v-for="typeNode in tree"
                    :key="typeNode.type"
                    class="wh-cascader-row"
                    :class="{ 'is-active': activeType === typeNode.type }"
                    @mouseenter="activateType(typeNode)"
                    @click="activateType(typeNode)"
                  >
                    <span
                      v-if="!single"
                      class="wh-check-box"
                      :class="{
                        'is-checked': isGroupAllChecked(typeNode.leafValues),
                        'is-indeterminate': isGroupIndeterminate(typeNode.leafValues)
                      }"
                      role="checkbox"
                      :aria-checked="isGroupAllChecked(typeNode.leafValues)"
                      :aria-label="'全选' + typeNode.label"
                      @click.stop="toggleGroupValues(typeNode.leafValues); activateType(typeNode)"
                    ></span>
                    <span class="wh-cascader-row__label">{{ typeNode.label }}</span>
                    <span class="wh-cascader-row__count" :class="{ 'has-selected': countSelectedIn(typeNode.leafValues) > 0 }">
                      {{ countSelectedIn(typeNode.leafValues) > 0 ? countSelectedIn(typeNode.leafValues) + '/' + typeNode.leafValues.length : typeNode.leafValues.length }}
                    </span>
                    <span class="wh-cascader-row__chevron">›</span>
                  </div>
                </div>
              </div>

              <div v-if="currentTypeNode && currentTypeNode.hasSubGroup" class="wh-cascader-col wh-cascader-col--sub">
                <div class="wh-cascader-col__header">{{ currentTypeNode.subGroupTitle }}</div>
                <div class="wh-cascader-col__list">
                  <div
                    v-for="sg in currentTypeNode.subGroups"
                    :key="sg.key"
                    class="wh-cascader-row"
                    :class="{ 'is-active': currentSubGroupNode && currentSubGroupNode.key === sg.key }"
                    @mouseenter="activateSubGroup(sg)"
                    @click="activateSubGroup(sg)"
                  >
                    <span
                      v-if="!single"
                      class="wh-check-box"
                      :class="{
                        'is-checked': isGroupAllChecked(sg.leafValues),
                        'is-indeterminate': isGroupIndeterminate(sg.leafValues)
                      }"
                      role="checkbox"
                      :aria-checked="isGroupAllChecked(sg.leafValues)"
                      :aria-label="'全选' + sg.label"
                      @click.stop="toggleGroupValues(sg.leafValues); activateSubGroup(sg)"
                    ></span>
                    <span class="wh-cascader-row__label">{{ sg.label }}</span>
                    <span class="wh-cascader-row__count" :class="{ 'has-selected': countSelectedIn(sg.leafValues) > 0 }">
                      {{ countSelectedIn(sg.leafValues) > 0 ? countSelectedIn(sg.leafValues) + '/' + sg.leafValues.length : sg.leafValues.length }}
                    </span>
                    <span class="wh-cascader-row__chevron">›</span>
                  </div>
                </div>
              </div>

              <div class="wh-cascader-col wh-cascader-col--leaf">
                <div class="wh-cascader-col__header">仓库（常用优先）</div>
                <div class="wh-cascader-col__list">
                  <div
                    v-for="wh in currentWarehouses"
                    :key="wh.value"
                    class="wh-cascader-leaf-row"
                    :class="{ 'is-checked': selectedSet.has(wh.value), 'is-disabled': disabledSet.has(wh.value) }"
                    :role="single ? 'radio' : 'checkbox'"
                    :aria-checked="selectedSet.has(wh.value)"
                    :aria-disabled="disabledSet.has(wh.value)"
                    :title="disabledSet.has(wh.value) ? disabledReason : wh.label"
                    :tabindex="disabledSet.has(wh.value) ? -1 : 0"
                    @click="toggleLeaf(wh.value)"
                    @keydown.enter.prevent="toggleLeaf(wh.value)"
                    @keydown.space.prevent="toggleLeaf(wh.value)"
                  >
                    <span class="wh-check-box" :class="{ 'is-checked': selectedSet.has(wh.value) }"></span>
                    <span class="wh-cascader-leaf-row__text" :title="disabledSet.has(wh.value) ? disabledReason : wh.label">
                      <span class="wh-cascader-leaf-row__name">{{ wh.name }}</span>
                      <small v-if="wh.code" class="wh-cascader-leaf-row__code">（{{ wh.code }}）</small>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="wh-cascader-footer">
              <span class="wh-cascader-footer__summary">已选 <b>{{ selectedList.length }}</b> 个仓库</span>
              <div class="wh-cascader-footer__actions">
                <button
                  v-if="!single && searchKeyword.trim() && filteredLeaves.length"
                  type="button"
                  class="wh-cascader-footer__link"
                  @click="selectAllFiltered"
                >全选搜索结果</button>
                <button
                  type="button"
                  class="wh-cascader-footer__link"
                  :disabled="!selectedList.length"
                  @click="clearAll"
                >清空已选</button>
                <button
                  type="button"
                  class="wh-cascader-footer__confirm"
                  @click="popoverVisible = false"
                >确定</button>
              </div>
            </div>
          </div>
        </el-popover>
      `
    });
  }

  // 出入库方向 + 变动类型二级级联枚举（全部 32 项标准枚举，按业务高频常用优先置顶排序）
  const FLOW_TYPE_GROUPS = Object.freeze([
    {
      direction: '入库',
      label: '入库',
      types: Object.freeze([
        '采购入库',
        '调拨入库',
        '加工入库',
        '货权转移入库',
        '销售退件入库',
        '盘盈入库',
        '期初入库',
        '采购补换货入库',
        '退货入库',
        '换标入库',
        '次品入库',
        '借样入库',
        '还样入库',
        '送修入库',
        '赠品入库',
        '其他入库'
      ])
    },
    {
      direction: '出库',
      label: '出库',
      types: Object.freeze([
        '销售出库',
        '调拨出库',
        '加工出库',
        '货权转移出库',
        '盘亏出库',
        '报损出库',
        '采购退货出库',
        '耗材领用出库',
        '关联辅料出库',
        '换标出库',
        '样品出库',
        '借样出库',
        '还样出库',
        '送修出库',
        '报废出库',
        '其他出库'
      ])
    }
  ]);

  function matchesFlowTypes(selectedOpTypes, row) {
    if (!Array.isArray(selectedOpTypes) || !selectedOpTypes.length) return true;
    const set = new Set(selectedOpTypes);
    if (set.has(row.opType)) return true;
    for (const group of FLOW_TYPE_GROUPS) {
      const allGroupSelected = group.types.every((t) => set.has(t));
      if (allGroupSelected && row.direction === group.direction) return true;
    }
    return false;
  }

  function createDateShortcuts() {
    const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return [
      {
        text: '今天',
        value: () => {
          const today = startOfDay(new Date());
          return [today, today];
        }
      },
      {
        text: '昨天',
        value: () => {
          const d = startOfDay(new Date());
          d.setDate(d.getDate() - 1);
          return [d, new Date(d)];
        }
      },
      {
        text: '近 7 天',
        value: () => {
          const end = startOfDay(new Date());
          const start = new Date(end);
          start.setDate(start.getDate() - 6);
          return [start, end];
        }
      },
      {
        text: '近 30 天',
        value: () => {
          const end = startOfDay(new Date());
          const start = new Date(end);
          start.setDate(start.getDate() - 29);
          return [start, end];
        }
      },
      {
        text: '本月',
        value: () => {
          const now = startOfDay(new Date());
          const start = new Date(now.getFullYear(), now.getMonth(), 1);
          return [start, now];
        }
      },
      {
        text: '上月',
        value: () => {
          const now = new Date();
          const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
          const end = new Date(now.getFullYear(), now.getMonth(), 0);
          return [start, end];
        }
      }
    ];
  }

  function createFlowTypeCascaderComponent() {
    if (!window.Vue) return null;
    const { defineComponent, ref, computed, watch, nextTick } = window.Vue;

    return defineComponent({
      name: 'FlowTypeCascader',
      props: {
        modelValue: { type: Array, default: () => [] },
        placeholder: { type: String, default: '请选择变动类型' }
      },
      emits: ['update:modelValue', 'change'],
      setup(props, { emit }) {
        const popoverVisible = ref(false);
        const hovering = ref(false);
        const searchKeyword = ref('');
        const searchInputRef = ref(null);
        const groups = FLOW_TYPE_GROUPS;
        const activeDirection = ref(groups[0].direction);

        const selectedList = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []));
        const selectedSet = computed(() => new Set(selectedList.value));

        watch(popoverVisible, (open) => {
          if (open) {
            searchKeyword.value = '';
            const first = selectedList.value[0];
            if (first) {
              const matched = groups.find((g) => g.types.includes(first));
              if (matched) activeDirection.value = matched.direction;
            } else {
              activeDirection.value = groups[0].direction;
            }
            nextTick(() => {
              searchInputRef.value?.focus?.();
            });
          }
        });

        const currentGroup = computed(() => groups.find((g) => g.direction === activeDirection.value) || groups[0]);

        const allLeaves = computed(() =>
          groups.flatMap((g) =>
            g.types.map((t) => ({
              value: t,
              label: t,
              direction: g.direction,
              searchText: `${g.direction} ${t}`.toLowerCase()
            }))
          )
        );

        const filteredLeaves = computed(() => {
          const kw = searchKeyword.value.trim().toLowerCase();
          if (!kw) return [];
          return allLeaves.value.filter((item) => item.searchText.includes(kw));
        });

        const updateSelection = (nextArray) => {
          const seen = new Set();
          const deduped = [];
          nextArray.forEach((val) => {
            if (val && !seen.has(val)) {
              seen.add(val);
              deduped.push(val);
            }
          });
          emit('update:modelValue', deduped);
          emit('change', deduped);
        };

        const countSelectedIn = (types) => types.reduce((acc, t) => acc + (selectedSet.value.has(t) ? 1 : 0), 0);
        const isGroupAllChecked = (types) => types.length > 0 && countSelectedIn(types) === types.length;
        const isGroupIndeterminate = (types) => {
          const c = countSelectedIn(types);
          return c > 0 && c < types.length;
        };

        const toggleGroup = (types) => {
          if (isGroupAllChecked(types)) {
            const removeSet = new Set(types);
            updateSelection(selectedList.value.filter((v) => !removeSet.has(v)));
          } else {
            updateSelection([...selectedList.value, ...types]);
          }
        };

        const toggleLeaf = (val) => {
          if (selectedSet.value.has(val)) {
            updateSelection(selectedList.value.filter((v) => v !== val));
          } else {
            updateSelection([...selectedList.value, val]);
          }
        };

        const clearAll = () => updateSelection([]);
        const selectAllFiltered = () => updateSelection([...selectedList.value, ...filteredLeaves.value.map((i) => i.value)]);

        // 智能聚合标签：当某方向 16 项全选时折叠显示为「入库（全部）」或「出库（全部）」
        const displayTokens = computed(() => {
          if (!selectedList.value.length) return [];
          const tokens = [];
          const consumed = new Set();
          groups.forEach((g) => {
            if (isGroupAllChecked(g.types)) {
              tokens.push({ label: `${g.direction}（全部）`, values: [...g.types] });
              g.types.forEach((t) => consumed.add(t));
            }
          });
          selectedList.value.forEach((val) => {
            if (!consumed.has(val)) {
              tokens.push({ label: val, values: [val] });
            }
          });
          return tokens;
        });

        const removeFirstToken = () => {
          if (!displayTokens.value.length) return;
          const removeSet = new Set(displayTokens.value[0].values);
          updateSelection(selectedList.value.filter((v) => !removeSet.has(v)));
        };

        const firstTokenLabel = computed(() => displayTokens.value[0]?.label || '');
        const restTokenLabels = computed(() => displayTokens.value.slice(1).map((t) => t.label));
        const showClearIcon = computed(() => hovering.value && selectedList.value.length > 0);

        return {
          popoverVisible,
          hovering,
          searchKeyword,
          searchInputRef,
          groups,
          activeDirection,
          selectedList,
          selectedSet,
          currentGroup,
          filteredLeaves,
          countSelectedIn,
          isGroupAllChecked,
          isGroupIndeterminate,
          toggleGroup,
          toggleLeaf,
          clearAll,
          selectAllFiltered,
          removeFirstToken,
          firstTokenLabel,
          restTokenLabels,
          showClearIcon
        };
      },
      template: `
        <el-popover
          v-model:visible="popoverVisible"
          trigger="click"
          placement="bottom-start"
          :width="440"
          :show-arrow="false"
          :offset="4"
          popper-class="wh-cascader-popper"
          teleported
        >
          <template #reference>
            <div
              class="wh-cascader-trigger"
              :class="{ 'is-focus': popoverVisible, 'has-value': selectedList.length > 0 }"
              tabindex="0"
              role="combobox"
              :aria-expanded="popoverVisible"
              :aria-label="placeholder"
              @mouseenter="hovering = true"
              @mouseleave="hovering = false"
              @keydown.enter.prevent="popoverVisible = !popoverVisible"
            >
              <div class="wh-cascader-trigger__content">
                <span v-if="!selectedList.length" class="wh-cascader-trigger__placeholder">{{ placeholder }}</span>
                <template v-else>
                  <span class="wh-cascader-tag wh-cascader-tag--primary" :title="firstTokenLabel">
                    <span class="wh-cascader-tag__text">{{ firstTokenLabel }}</span>
                    <button type="button" class="wh-cascader-tag__close" aria-label="移除所选变动类型" @click.stop="removeFirstToken">×</button>
                  </span>
                  <el-tooltip v-if="restTokenLabels.length" placement="top" effect="light">
                    <template #content>
                      <div class="wh-cascader-tooltip-list">
                        <div v-for="item in restTokenLabels" :key="item">{{ item }}</div>
                      </div>
                    </template>
                    <span class="wh-cascader-tag wh-cascader-tag--count">+{{ restTokenLabels.length }}</span>
                  </el-tooltip>
                </template>
              </div>
              <span class="wh-cascader-trigger__suffix">
                <button
                  v-if="showClearIcon"
                  type="button"
                  class="wh-cascader-trigger__clear"
                  aria-label="清空变动类型筛选"
                  @click.stop="clearAll"
                >×</button>
                <svg v-else class="wh-cascader-trigger__arrow" :class="{ 'is-reverse': popoverVisible }" viewBox="0 0 1024 1024" aria-hidden="true">
                  <path d="M831.872 340.864 512 652.672 192.128 340.864a30.592 30.592 0 0 0-42.752 0 29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0 41.728 30.592 30.592 0 0 0-42.752 0z" fill="currentColor"></path>
                </svg>
              </span>
            </div>
          </template>

          <div class="wh-cascader-panel" @click.stop @keydown.esc.stop="popoverVisible = false">
            <div class="wh-cascader-search">
              <el-input
                ref="searchInputRef"
                v-model="searchKeyword"
                clearable
                placeholder="搜索变动类型（如：采购、销售、调拨、货权）..."
              ></el-input>
            </div>

            <div v-if="searchKeyword.trim()" class="wh-cascader-search-list">
              <template v-if="filteredLeaves.length">
                <label
                  v-for="item in filteredLeaves"
                  :key="item.value"
                  class="wh-cascader-search-item"
                  :class="{ 'is-checked': selectedSet.has(item.value) }"
                  @click.prevent="toggleLeaf(item.value)"
                >
                  <span class="wh-check-box" :class="{ 'is-checked': selectedSet.has(item.value) }"></span>
                  <span class="wh-cascader-search-item__path">{{ item.direction }}</span>
                  <span class="wh-cascader-search-item__name">{{ item.label }}</span>
                </label>
              </template>
              <div v-else class="wh-cascader-empty">未找到匹配的变动类型</div>
            </div>

            <div v-else class="wh-cascader-columns is-two-cols">
              <div class="wh-cascader-col wh-cascader-col--type">
                <div class="wh-cascader-col__header">出入库方向</div>
                <div class="wh-cascader-col__list">
                  <div
                    v-for="group in groups"
                    :key="group.direction"
                    class="wh-cascader-row"
                    :class="{ 'is-active': activeDirection === group.direction }"
                    @mouseenter="activeDirection = group.direction"
                    @click="activeDirection = group.direction"
                  >
                    <span
                      class="wh-check-box"
                      :class="{
                        'is-checked': isGroupAllChecked(group.types),
                        'is-indeterminate': isGroupIndeterminate(group.types)
                      }"
                      role="checkbox"
                      :aria-checked="isGroupAllChecked(group.types)"
                      :aria-label="'全选' + group.label"
                      @click.stop="toggleGroup(group.types); activeDirection = group.direction"
                    ></span>
                    <span class="wh-cascader-row__label">{{ group.label }}</span>
                    <span class="wh-cascader-row__count" :class="{ 'has-selected': countSelectedIn(group.types) > 0 }">
                      {{ countSelectedIn(group.types) > 0 ? countSelectedIn(group.types) + '/' + group.types.length : group.types.length }}
                    </span>
                    <span class="wh-cascader-row__chevron">›</span>
                  </div>
                </div>
              </div>

              <div class="wh-cascader-col wh-cascader-col--leaf">
                <div class="wh-cascader-col__header">变动类型（常用优先）</div>
                <div class="wh-cascader-col__list">
                  <div
                    v-for="typeName in currentGroup.types"
                    :key="typeName"
                    class="wh-cascader-leaf-row"
                    :class="{ 'is-checked': selectedSet.has(typeName) }"
                    role="checkbox"
                    :aria-checked="selectedSet.has(typeName)"
                    @click="toggleLeaf(typeName)"
                  >
                    <span class="wh-check-box" :class="{ 'is-checked': selectedSet.has(typeName) }"></span>
                    <span class="wh-cascader-leaf-row__text" :title="typeName">
                      <span class="wh-cascader-leaf-row__name">{{ typeName }}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="wh-cascader-footer">
              <span class="wh-cascader-footer__summary">已选 <b>{{ selectedList.length }}</b> 项类型</span>
              <div class="wh-cascader-footer__actions">
                <button
                  v-if="searchKeyword.trim() && filteredLeaves.length"
                  type="button"
                  class="wh-cascader-footer__link"
                  @click="selectAllFiltered"
                >全选搜索结果</button>
                <button
                  type="button"
                  class="wh-cascader-footer__link"
                  :disabled="!selectedList.length"
                  @click="clearAll"
                >清空已选</button>
                <button
                  type="button"
                  class="wh-cascader-footer__confirm"
                  @click="popoverVisible = false"
                >确定</button>
              </div>
            </div>
          </div>
        </el-popover>
      `
    });
  }

  function createCountryRegionCascaderComponent() {
    if (!window.Vue) return null;
    const { defineComponent, ref, computed, watch, nextTick } = window.Vue;

    return defineComponent({
      name: 'CountryRegionCascader',
      props: {
        modelValue: { type: Array, default: () => [] },
        placeholder: { type: String, default: '请选择国家（地区）' }
      },
      emits: ['update:modelValue', 'change'],
      setup(props, { emit }) {
        const popoverVisible = ref(false);
        const hovering = ref(false);
        const searchKeyword = ref('');
        const searchInputRef = ref(null);
        const groups = COUNTRY_REGION_GROUPS;
        const activeRegion = ref(groups[0].region);
        const lastClickedCountry = ref('');

        const allCountryValues = computed(() => groups.flatMap((g) => g.countries));
        const selectedList = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []));
        const selectedSet = computed(() => new Set(selectedList.value));

        watch(popoverVisible, (open) => {
          if (open) {
            searchKeyword.value = '';
            lastClickedCountry.value = '';
            const first = selectedList.value[0];
            if (first) {
              const matched = groups.find((g) => g.countries.includes(first));
              if (matched) activeRegion.value = matched.region;
            } else {
              activeRegion.value = groups[0].region;
            }
            nextTick(() => {
              searchInputRef.value?.focus?.();
            });
          }
        });

        const currentGroup = computed(() => groups.find((g) => g.region === activeRegion.value) || groups[0]);

        const allLeaves = computed(() =>
          groups.flatMap((g) =>
            g.items.map((item) => ({
              value: item.label,
              label: item.label,
              region: g.region,
              searchText: `${g.region} ${item.label} ${item.en}`.toLowerCase()
            }))
          )
        );

        const filteredLeaves = computed(() => {
          const kw = searchKeyword.value.trim().toLowerCase();
          if (!kw) return [];
          return allLeaves.value.filter((item) => item.searchText.includes(kw));
        });

        const updateSelection = (nextArray) => {
          const seen = new Set();
          const deduped = [];
          nextArray.forEach((val) => {
            if (val && !seen.has(val)) {
              seen.add(val);
              deduped.push(val);
            }
          });
          emit('update:modelValue', deduped);
          emit('change', deduped);
        };

        const countSelectedIn = (countryList) => countryList.reduce((acc, c) => acc + (selectedSet.value.has(c) ? 1 : 0), 0);
        const isGroupAllChecked = (countryList) => countryList.length > 0 && countSelectedIn(countryList) === countryList.length;
        const isGroupIndeterminate = (countryList) => {
          const c = countSelectedIn(countryList);
          return c > 0 && c < countryList.length;
        };

        const isAllChecked = computed(() => isGroupAllChecked(allCountryValues.value));
        const isAllIndeterminate = computed(() => isGroupIndeterminate(allCountryValues.value));

        const toggleAll = () => {
          if (isAllChecked.value) {
            updateSelection([]);
          } else {
            updateSelection([...allCountryValues.value]);
          }
        };

        const toggleGroup = (countryList) => {
          if (isGroupAllChecked(countryList)) {
            const removeSet = new Set(countryList);
            updateSelection(selectedList.value.filter((v) => !removeSet.has(v)));
          } else {
            updateSelection([...selectedList.value, ...countryList]);
          }
        };

        const handleLeafClick = (val, event) => {
          const list = currentGroup.value.countries;
          if (event && event.shiftKey && lastClickedCountry.value && list.includes(lastClickedCountry.value) && list.includes(val)) {
            const idxA = list.indexOf(lastClickedCountry.value);
            const idxB = list.indexOf(val);
            const [start, end] = idxA < idxB ? [idxA, idxB] : [idxB, idxA];
            const rangeVals = list.slice(start, end + 1);
            const shouldCheck = !selectedSet.value.has(val);
            if (shouldCheck) {
              updateSelection([...selectedList.value, ...rangeVals]);
            } else {
              const removeSet = new Set(rangeVals);
              updateSelection(selectedList.value.filter((v) => !removeSet.has(v)));
            }
            lastClickedCountry.value = val;
            return;
          }
          if (selectedSet.value.has(val)) {
            updateSelection(selectedList.value.filter((v) => v !== val));
          } else {
            updateSelection([...selectedList.value, val]);
          }
          lastClickedCountry.value = val;
        };

        const clearAll = () => updateSelection([]);
        const selectAllFiltered = () => updateSelection([...selectedList.value, ...filteredLeaves.value.map((i) => i.value)]);

        // 智能聚合标签：全选 40 国显示「全部国家（地区）」，某地区全选显示「美洲（全部）」等
        const displayTokens = computed(() => {
          if (!selectedList.value.length) return [];
          if (isAllChecked.value) {
            return [{ label: '全部国家（地区）', values: [...allCountryValues.value] }];
          }
          const tokens = [];
          const consumed = new Set();
          groups.forEach((g) => {
            if (isGroupAllChecked(g.countries)) {
              tokens.push({ label: `${g.label}（全部）`, values: [...g.countries] });
              g.countries.forEach((c) => consumed.add(c));
            }
          });
          selectedList.value.forEach((val) => {
            if (!consumed.has(val)) {
              tokens.push({ label: val, values: [val] });
            }
          });
          return tokens;
        });

        const removeFirstToken = () => {
          if (!displayTokens.value.length) return;
          const removeSet = new Set(displayTokens.value[0].values);
          updateSelection(selectedList.value.filter((v) => !removeSet.has(v)));
        };

        const firstTokenLabel = computed(() => displayTokens.value[0]?.label || '');
        const restTokenLabels = computed(() => displayTokens.value.slice(1).map((t) => t.label));
        const showClearIcon = computed(() => hovering.value && selectedList.value.length > 0);

        return {
          popoverVisible,
          hovering,
          searchKeyword,
          searchInputRef,
          groups,
          activeRegion,
          allCountryValues,
          selectedList,
          selectedSet,
          currentGroup,
          filteredLeaves,
          countSelectedIn,
          isGroupAllChecked,
          isGroupIndeterminate,
          isAllChecked,
          isAllIndeterminate,
          toggleAll,
          toggleGroup,
          handleLeafClick,
          clearAll,
          selectAllFiltered,
          removeFirstToken,
          firstTokenLabel,
          restTokenLabels,
          showClearIcon
        };
      },
      template: `
        <el-popover
          v-model:visible="popoverVisible"
          trigger="click"
          placement="bottom-start"
          :width="440"
          :show-arrow="false"
          :offset="4"
          popper-class="wh-cascader-popper"
          teleported
        >
          <template #reference>
            <div
              class="wh-cascader-trigger"
              :class="{ 'is-focus': popoverVisible, 'has-value': selectedList.length > 0 }"
              tabindex="0"
              role="combobox"
              :aria-expanded="popoverVisible"
              :aria-label="placeholder"
              @mouseenter="hovering = true"
              @mouseleave="hovering = false"
              @keydown.enter.prevent="popoverVisible = !popoverVisible"
            >
              <div class="wh-cascader-trigger__content">
                <span v-if="!selectedList.length" class="wh-cascader-trigger__placeholder">{{ placeholder }}</span>
                <template v-else>
                  <span class="wh-cascader-tag wh-cascader-tag--primary" :title="firstTokenLabel">
                    <span class="wh-cascader-tag__text">{{ firstTokenLabel }}</span>
                    <button type="button" class="wh-cascader-tag__close" aria-label="移除所选国家" @click.stop="removeFirstToken">×</button>
                  </span>
                  <el-tooltip v-if="restTokenLabels.length" placement="top" effect="light">
                    <template #content>
                      <div class="wh-cascader-tooltip-list">
                        <div v-for="item in restTokenLabels" :key="item">{{ item }}</div>
                      </div>
                    </template>
                    <span class="wh-cascader-tag wh-cascader-tag--count">+{{ restTokenLabels.length }}</span>
                  </el-tooltip>
                </template>
              </div>
              <span class="wh-cascader-trigger__suffix">
                <button
                  v-if="showClearIcon"
                  type="button"
                  class="wh-cascader-trigger__clear"
                  aria-label="清空国家（地区）筛选"
                  @click.stop="clearAll"
                >×</button>
                <svg v-else class="wh-cascader-trigger__arrow" :class="{ 'is-reverse': popoverVisible }" viewBox="0 0 1024 1024" aria-hidden="true">
                  <path d="M831.872 340.864 512 652.672 192.128 340.864a30.592 30.592 0 0 0-42.752 0 29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0 41.728 30.592 30.592 0 0 0-42.752 0z" fill="currentColor"></path>
                </svg>
              </span>
            </div>
          </template>

          <div class="wh-cascader-panel" @click.stop @keydown.esc.stop="popoverVisible = false">
            <div class="wh-cascader-search">
              <el-input
                ref="searchInputRef"
                v-model="searchKeyword"
                clearable
                placeholder="搜索国家名称 / 二位代码（如：美国、US、欧洲）..."
              ></el-input>
            </div>

            <div v-if="searchKeyword.trim()" class="wh-cascader-search-list">
              <template v-if="filteredLeaves.length">
                <label
                  v-for="item in filteredLeaves"
                  :key="item.value"
                  class="wh-cascader-search-item"
                  :class="{ 'is-checked': selectedSet.has(item.value) }"
                  @click.prevent="handleLeafClick(item.value, null)"
                >
                  <span class="wh-check-box" :class="{ 'is-checked': selectedSet.has(item.value) }"></span>
                  <span class="wh-cascader-search-item__path">{{ item.region }}</span>
                  <span class="wh-cascader-search-item__name">{{ item.label }}</span>
                </label>
              </template>
              <div v-else class="wh-cascader-empty">未找到匹配的国家（地区）</div>
            </div>

            <div v-else class="wh-cascader-columns is-two-cols">
              <div class="wh-cascader-col wh-cascader-col--type">
                <div class="wh-cascader-col__header">地区</div>
                <div class="wh-cascader-col__list">
                  <div
                    class="wh-cascader-row wh-cascader-row--select-all"
                    role="checkbox"
                    :aria-checked="isAllChecked"
                    aria-label="全选全部国家（地区）"
                    @click="toggleAll"
                  >
                    <span
                      class="wh-check-box"
                      :class="{
                        'is-checked': isAllChecked,
                        'is-indeterminate': isAllIndeterminate
                      }"
                    ></span>
                    <span class="wh-cascader-row__label">全选</span>
                    <span class="wh-cascader-row__count" :class="{ 'has-selected': selectedList.length > 0 }">
                      {{ selectedList.length > 0 ? selectedList.length + '/' + allCountryValues.length : allCountryValues.length }}
                    </span>
                  </div>

                  <div
                    v-for="group in groups"
                    :key="group.region"
                    class="wh-cascader-row"
                    :class="{ 'is-active': activeRegion === group.region }"
                    @mouseenter="activeRegion = group.region"
                    @click="activeRegion = group.region"
                  >
                    <span
                      class="wh-check-box"
                      :class="{
                        'is-checked': isGroupAllChecked(group.countries),
                        'is-indeterminate': isGroupIndeterminate(group.countries)
                      }"
                      role="checkbox"
                      :aria-checked="isGroupAllChecked(group.countries)"
                      :aria-label="'全选' + group.label"
                      @click.stop="toggleGroup(group.countries); activeRegion = group.region"
                    ></span>
                    <span class="wh-cascader-row__label">{{ group.label }}</span>
                    <span class="wh-cascader-row__count" :class="{ 'has-selected': countSelectedIn(group.countries) > 0 }">
                      {{ countSelectedIn(group.countries) > 0 ? countSelectedIn(group.countries) + '/' + group.countries.length : group.countries.length }}
                    </span>
                    <span class="wh-cascader-row__chevron">›</span>
                  </div>
                </div>
              </div>

              <div class="wh-cascader-col wh-cascader-col--leaf">
                <div class="wh-cascader-col__header">国家（地区）</div>
                <div class="wh-cascader-col__list">
                  <div
                    v-for="countryName in currentGroup.countries"
                    :key="countryName"
                    class="wh-cascader-leaf-row"
                    :class="{ 'is-checked': selectedSet.has(countryName) }"
                    role="checkbox"
                    :aria-checked="selectedSet.has(countryName)"
                    @click="handleLeafClick(countryName, $event)"
                  >
                    <span class="wh-check-box" :class="{ 'is-checked': selectedSet.has(countryName) }"></span>
                    <span class="wh-cascader-leaf-row__text" :title="countryName">
                      <span class="wh-cascader-leaf-row__name">{{ countryName }}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="wh-cascader-footer">
              <span class="wh-cascader-footer__summary">已选 <b>{{ selectedList.length }}</b> 个国家 <small class="wh-cascader-footer__hint">· 按住 Shift 可快速多选</small></span>
              <div class="wh-cascader-footer__actions">
                <button
                  v-if="searchKeyword.trim() && filteredLeaves.length"
                  type="button"
                  class="wh-cascader-footer__link"
                  @click="selectAllFiltered"
                >全选搜索结果</button>
                <button
                  type="button"
                  class="wh-cascader-footer__link"
                  :disabled="!selectedList.length"
                  @click="clearAll"
                >清空已选</button>
                <button
                  type="button"
                  class="wh-cascader-footer__confirm"
                  @click="popoverVisible = false"
                >确定</button>
              </div>
            </div>
          </div>
        </el-popover>
      `
    });
  }

  window.WarehouseAttributes = Object.freeze({
    values,
    catalog,
    byName,
    codes,
    countries,
    countryRegionGroups: COUNTRY_REGION_GROUPS,
    flowTypeGroups: FLOW_TYPE_GROUPS,
    of: (name) => byName[name] || '',
    codeOf: (name) => codes[name] || '',
    countryOf: (name) => countries[name] || '',
    labelOf,
    buildCascadeTree,
    matchesFlowTypes,
    createDateShortcuts,
    install(app) {
      const whComp = createWarehouseCascaderComponent();
      if (whComp) app.component('WarehouseCascader', whComp);
      const flowComp = createFlowTypeCascaderComponent();
      if (flowComp) app.component('FlowTypeCascader', flowComp);
      const countryComp = createCountryRegionCascaderComponent();
      if (countryComp) app.component('CountryRegionCascader', countryComp);
      return app;
    }
  });
})();
