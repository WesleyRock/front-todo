<template>
  <v-app>
    <v-main style="background-color: #18181c;">
      <v-container class="fill-heigh" style="max-width: 900px;">
        <TimelineList />
        <TaskForm />
      </v-container>
    </v-main>
</v-app>
</template>

<script lang="ts" setup>
import TimelineList from '../../components/template/TimelineList.vue';
import TaskForm from '../../components/task/TaskForm.vue';
</script>

<style scoped>
h1 {
  color: #a50034;
}

.bar-margin {
  margin-left: 340px;
  margin-right: 340px;
}

.subcard {
  background-color: black !important;
  color: white !important;

}
</style>
