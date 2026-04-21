<script setup lang="ts">
import dayjs from 'dayjs'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { configRoutes } from '../../router'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const menuList = ref<any[]>(configRoutes.children)
const currentYear = dayjs().year()

function cleanMenuList(menu: any) {
    const newList = menu
    for (let i = 0; i < newList.length; i++) {
        if (newList[i].children) {
            cleanMenuList(newList[i].children)
        }
        if (!newList[i].meta) {
            newList.splice(i, 1)
            i--
        }
    }

    return newList
}

menuList.value = cleanMenuList(menuList.value)

function skip(path: string) {
    router.push(path)
}
</script>

<template>
  <div class="flex min-h-[calc(100%-280px)]">
    <ul class="w-56 m-0 mr-3 min-w-56 menu bg-base-200 pt-14">
      <li v-for="item in menuList" :key="item.name">
        <details v-if="item.children && !item.meta.hidden" open>
          <summary>{{ item.meta.title }}</summary>
          <ul>
            <li v-for="subItem in item.children" :key="subItem.name">
              <details v-if="subItem.children" open>
                <summary>{{ subItem.meta!.title }}</summary>
                <ul>
                  <li v-for="subSubItem in subItem.children" :key="subSubItem.name">
                    <a
                      :style="subSubItem.name === route.name ? 'background-color:rgba(12,12,12,0.2)' : ''"
                      @click="skip(subItem.path)"
                    >{{
                      subSubItem.meta!.title }}</a>
                  </li>
                </ul>
              </details>
              <a
                v-else :style="subItem.name === route.name ? 'background-color:rgba(12,12,12,0.2)' : ''"
                @click="skip(subItem.path)"
              >{{
                subItem.meta!.title }}</a>
            </li>
          </ul>
        </details>
        <a
          v-else-if="!item.meta.hidden" :style="item.name === route.name ? 'background-color:rgba(12,12,12,0.2)' : ''"
          @click="skip(item.path)"
        >{{ item.meta!.title }}</a>
        <div v-else />
      </li>
    </ul>
    <router-view class="flex-1 mt-5" />
  </div>


  <footer class="p-10 rounded footer footer-center bg-base-200 h-70 flex flex-col gap-4 text-base-content">

    <!-- 谚语 -->
    <nav class="grid grid-flow-col gap-4">
      <a class="cursor-pointer link link-hover text-inherit" target="_blank" href="https://1kw20.fun">{{ t('footer.self-reflection') }}</a>
    </nav>
    <nav>
      <a class="cursor-pointer link link-hover text-inherit" target="_blank" href="https://1kw20.fun">{{ t('footer.thiefEasy') }}</a>
    </nav>
  
    <!-- 第三方连接 -->
    <!-- <nav>   学到了nav组件:<nav> 是 HTML5 的导航容器标签，在 Vue 组件里用它，只是正常写 HTML，Vue 不会对它做特殊处理。
            <div class="grid grid-flow-col gap-4">
              <a href="https://github.com/LOG1997/log-lottery" target="_blank" class="cursor-pointer text-inherit">
                <svg-icon name="github" />
              </a>
              <a href="https://twitter.com/TaborSwift" target="_blank" class="cursor-pointer ">
                <svg-icon name="twitter" /></a>
              <a href="https://www.instagram.com/log.z1997/" target="_blank" class="cursor-pointer ">
                <svg-icon name="instagram" />
              </a>
            </div>
        </nav> -->

    <!-- 版权 -->
    <aside>
      <a class="p-0 m-0 hover:text-primary" href="http://socsupplychain.konenet.com:6176/" 
        target="_blank">Internal use within KONE. This is a test version.
      </a>
      <!-- 蜀ICP备2021028666号 -->

      <p>Copyright © {{ currentYear }} - All right reserved by <a class="link link-primary" 
        href="http://socsupplychain.konenet.com:6176/"
        target="_blank">KONE</a></p>
        <!-- href="https://github.com/LOG1997" -->
    </aside>

  </footer>

</template>

<style scoped></style>
