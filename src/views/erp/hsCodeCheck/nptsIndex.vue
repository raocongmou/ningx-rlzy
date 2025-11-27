<script>
import HSCodeCheck from './index'
export default {
  name: 'NptsHSCodeCheck',
  extends: HSCodeCheck,
  props: {
    docType: {
      type: String,
      default: 'A1401'
    }
  }
}
</script>
