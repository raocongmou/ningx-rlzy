<template>
  <div class="entry-box">
    <Entry @saveHead="handleSave"></Entry>
  </div>
</template>
<script>
import Entry from './Entry'

export default {
  name: 'EntryForBls',
  customOption: {
    channel: ''
  },
  components: {
    Entry
  },
  methods: {
    handleSend () {
      window.top.postMessage('messages from EntryForBls', '*')
    },
    handleSave (v) {
      window.top.postMessage({ action: 'saveHead', data: v }, '*')
    }
  }
}
</script>
