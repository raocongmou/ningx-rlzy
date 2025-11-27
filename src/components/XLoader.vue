<template>
  <div class="x-loader-box-wrap">
    <div class="x-loader-box-inner">
      <div class="x-loader-box">
        <div class="x-loader">
          <div class="face">
            <div class="circle"></div>
          </div>
          <div class="face">
            <div class="circle"></div>
          </div>
        </div>
        <div class="x-loader-bg">欢迎使用</div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'XLoader',
  data () {
    return {}
  },
  created () {
    const component = this.$mount()
    document.body.appendChild(component.$el)
  },
  destroyed () {
    this.$el.addEventListener('transitionend', () => {
      document.body.removeChild(this.$el)
    })
    this.$el.className += ' fade-leave'
  }
}
</script>

<style rel="stylesheet/scss" lang="scss">
$bg: #276ec4;
.x-loader-box-wrap,
.x-loader-box-inner {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
}

.x-loader-box-wrap {
  background-color: $bg;
  background-image: linear-gradient(55deg, #054593 0%, #4692f0 100%);
  opacity: 1;
  transition: opacity 0.9s;
  &.fade-leave {
    opacity: 0
  }
}

.x-loader-box-inner {
  background-color: transparent;
  background-image: url("/static/img/login-bg1.png");
  background-position: center center;
  background-size: cover;
}

.x-loader-box {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -150px 0 0 -150px;
  width: 300px;
  height: 300px;
}

.x-loader-bg {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 300px;
  height: 300px;
  background-color: rgba(32, 42, 58, .9);
  color: #20293a;
  border-radius: 50%;
  font-weight: bold;
  font-size: 24px;
  line-height: 1.5;
  text-align: center;
  animation: xLoaderText 10s ease infinite;

  &:after {
    position: absolute;
    content: "";
    top: -5%;
    left: -5%;
    right: 0;
    z-index: -1;
    height: 100%;
    width: 100%;
    margin: 0 auto;
    transform: scale(0.85);
    filter: blur(5vw);
    background: linear-gradient(270deg, #00fcbd, #7400f9);
    background-size: 150% 150%;
    border-radius: 50%;
    animation: xLoaderGlowmation 10s linear infinite;
  }
}

.x-loader {
  position: absolute;
  top: 0;
  left: 0;
  width: 20em;
  height: 20em;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;

  .face {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 50%;
    border-style: solid;
    animation: xLoaderAnimate 3s linear infinite;
  }

  .face:nth-child(1) {
    width: 100%;
    height: 100%;
    color: gold;
    border-color: currentColor transparent transparent currentColor;
    border-width: 0.2em 0.2em 0 0;
    --deg: -45deg;
    animation-direction: normal;
  }

  .face:nth-child(2) {
    top: 15%;
    left: 15%;
    width: 70%;
    height: 70%;
    color: lime;
    border-color: currentColor currentColor transparent transparent;
    border-width: 0.2em 0 0 0.2em;
    --deg: -135deg;
    animation-direction: reverse;
  }

  .face .circle {
    position: absolute;
    width: 50%;
    height: 0.1em;
    top: 50%;
    left: 50%;
    background-color: transparent;
    transform: rotate(var(--deg));
    transform-origin: left;
  }

  .face .circle::before {
    position: absolute;
    top: -0.5em;
    right: -0.5em;
    content: '';
    width: 1em;
    height: 1em;
    background-color: currentColor;
    border-radius: 50%;
    box-shadow: 0 0 2em,
    0 0 4em,
    0 0 6em,
    0 0 8em,
    0 0 10em,
    0 0 0 0.5em rgba(255, 255, 0, 0.1);
  }
}

@keyframes xLoaderGlowmation {
  0% {
    top: -3%;
    left: -3%;
    background-position: 0 50%;
    background-size: 150% 150%;
  }
  12.5% {
    top: -3%;
    left: 0;
    background-size: 70% 30%;
  }
  25% {
    top: -3%;
    left: 3%;
    background-size: 100% 50%;
  }
  37.5% {
    top: 0;
    left: 3%;
    background-size: 70% 30%;
  }
  50% {
    top: 3%;
    left: 3%;
    background-position: 100% 50%;
    background-size: 30% 30%;
  }
  62.5% {
    top: 3%;
    left: 0;
    background-size: 30% 70%;
  }
  75% {
    top: 3%;
    left: -3%;
    background-size: 50% 100%;
  }
  87.5% {
    top: 0;
    left: -3%;
    background-size: 30% 70%;
  }
  100% {
    top: -3%;
    left: -3%;
    background-position: 0 50%;
    background-size: 150% 150%;
  }
}

@keyframes xLoaderText {
  0% {
    color: #7400f9;
  }
  50% {
    color: #00fcbd;
  }
  100% {
    color: #7400f9;
  }
}

@keyframes xLoaderAnimate {
  to {
    transform: rotate(1turn);
  }
}
</style>
