<template>
  <div>
    <UiHeaderComponent></UiHeaderComponent>
    <slot></slot>
    <DelayHydration>
      <LazyUiFooterComponent />
    </DelayHydration>
  </div>
</template>
