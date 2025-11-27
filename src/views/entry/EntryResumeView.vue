<template>
  <CustomsFormsEntry
    :undress="false"
    :form="{type:'',option:''}"
    :data="infoD"></CustomsFormsEntry>
</template>

<script>
import { getEntryInfo } from '@/api/entryResume'
import CustomsFormsEntry from '@/views/prints/CustomsFormsEntry'

export default {
  name: 'EntryView',
  components: {
    CustomsFormsEntry
  },
  /*
  props: {
    seqNo: {
      type: String,
      default: ''
    }
  },
  */
  data () {
    return {
      infoD: {
        entryContainer: [],
        licenseDocusList: [],
        edocRealation: [],
        entryHead: {},
        entryList: [],
        otherPack: [],
      }
    }
  },
  computed: {
    seqNo () {
      return this.$route.query.seqNo
    },
    infoHead () {
      return this.infoD.entryHead || {}
    },
  },
  methods: {
    fetchData () {
      getEntryInfo({ seqNo: this.seqNo }).then(res => {
        // console.log(res)
        this.infoD = res.data
      })
    },
    print () {
      // window.printPreview()
      this.$router.push(`/print/printView/0/${this.seqNo}`)
    }
  },
  created () {
    this.fetchData()
  }
}
</script>
