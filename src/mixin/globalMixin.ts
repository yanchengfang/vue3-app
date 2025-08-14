import { ref, onMounted } from "vue";

export let popState = ref(true);

export function popClose() {
  popState.value = !popState.value
}

export function globalMixin() {
  onMounted(() => {
    console.log("请求接口~~~~")
  })
}