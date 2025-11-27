<script>
import HSCodeCheck from './index'
export default {
  name: 'EmsHSCodeCheck',
  extends: HSCodeCheck,
  props: {
    docType: {
      type: String,
      default: ''
    }
  }
}
</script>
