import { mount, flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import LandholdersInformationView from '@/views/RegisterViews/LandholdersInformationView.vue'
import FormContext from '@/context/FormContext.vue'
import ValidatorContext from '@/context/validators/ValidatorContext.vue'

vi.mock('vue3-gettext', () => ({
  useGettext: () => ({
    current: { value: 'en-us' },
    $gettext: (msgid: string) => msgid,
  }),
}))

vi.mock('flatpickr', () => ({
  default: vi.fn(() => ({
    open: vi.fn(),
    destroy: vi.fn(),
    clear: vi.fn(),
  })),
}))

vi.mock('@fortawesome/vue-fontawesome', () => ({
  FontAwesomeIcon: {
    name: 'FontAwesomeIcon',
    template: '<i></i>',
  },
}))

describe('LandholdersInformationView', () => {
  const router = createRouter({
    history: createWebHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/register/registrars_details', component: { template: '<div />' } },
      { path: '/register/rural_property', component: { template: '<div />' } },
      { path: '/register/property_map', component: { template: '<div />' } },
    ],
  })

  const mountView = async () => {
    const wrapper = mount(
      {
        components: { FormContext, ValidatorContext, LandholdersInformationView },
        template: `
          <FormContext>
            <ValidatorContext>
              <LandholdersInformationView />
            </ValidatorContext>
          </FormContext>
        `,
      },
      {
        global: {
          plugins: [router],
        },
      },
    )

    await flushPromises()
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()
    return wrapper
  }

  it('does not show required field errors when the screen opens', async () => {
    const wrapper = await mountView()

    expect(wrapper.text()).not.toContain('Personal ID is required!')
    expect(wrapper.text()).not.toContain('Name is required!')
    expect(wrapper.text()).not.toContain("Mother's name is required!")
  })

  it('shows required field errors after trying to add an empty landholder', async () => {
    const wrapper = await mountView()
    const addButton = wrapper
      .findAll('button')
      .find((button) => button.text().includes('Add owner/holder'))

    expect(addButton).toBeDefined()
    await addButton!.trigger('click')
    await flushPromises()
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Personal ID is required!')
    expect(wrapper.text()).toContain('Name is required!')
    expect(wrapper.text()).toContain("Mother's name is required!")
  })
})
