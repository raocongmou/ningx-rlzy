<script>
import EntryList from '../EntryList'

export default {
  name: 'ImportEntryList',
  extends: EntryList,
  props: {
    ieFlag: {
      type: String,
      default: 'I'
    }
  }
}
</script>
