export default function () {
  const h = this.$createElement
  return {
    form: [
      { type: 'text', name: 'gdsMtno', label: '物资编码', value: '' },
      { type: 'text', name: 'gdecd', label: '商品编码', value: '' },
      { type: 'text', name: '', label: '商品名称', value: '' },
      { type: 'text', name: 'brandName', label: '品牌', value: '' },
      { type: 'text', name: 'gdsSpcfModelDesc', label: '规格型号', value: '' },
      { type: 'daterange', name: 'dictDate', label: '归类日期' },
      {
        type: 'select',
        name: 'isUsefule',
        label: '是否有效',
        value: '',
        valueList: [
          { id: '', text: '全部' },
          { id: 'Y', text: '是' },
          { id: 'N', text: '否' },
        ],
      },
    ],
    columns: [
      {
        width: '100',
        prop: 'isUsefule',
        label: '是否有效',
        formatter: (row, column, cellValue, index) => {
          return h('span', { 'N': '否', 'Y': '是' }[cellValue] || '')
        },
      },
      { width: '140', prop: 'gdsMtno', label: '物资编码' },
      { width: '140', prop: 'gdecd', label: '商品编码' },
      { width: '140', prop: 'gdsNm', label: '商品名称' },
      { prop: 'gmodel', label: '规范申报' }, // normGdsSpcfModelDesc
    ],
  }
}
