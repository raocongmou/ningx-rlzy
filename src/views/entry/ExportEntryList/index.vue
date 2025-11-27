<script>
import EntryList from '../EntryList'

export default {
  name: 'ExportEntryList',
  extends: EntryList,
  props: {
    ieFlag: {
      type: String,
      default: 'E'
    }
  }
}
</script>
