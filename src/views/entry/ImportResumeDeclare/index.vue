<script>
import EntryList from '../ImportResumeEntry'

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
