import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// One sidebar for the whole site. Every board has the same sections in the
// same order; a board leaves out a section it does not have.
const sidebars: SidebarsConfig = {
  docs: [
    'boards',
    {
      type: 'category',
      label: 'TaishanPi 3M (RK3576)',
      link: {type: 'doc', id: 'taishanpi-3m/index'},
      items: [
        'taishanpi-3m/hardware',
        'taishanpi-3m/getting-started',
        'taishanpi-3m/accessories',
        'taishanpi-3m/armbian',
        'taishanpi-3m/npu',
        'taishanpi-3m/uefi',
        'taishanpi-3m/faq',
        'taishanpi-3m/where-to-buy',
      ],
    },
    {
      type: 'category',
      label: 'TaishanPi 1M (RK3566)',
      link: {type: 'doc', id: 'taishanpi-1m/index'},
      items: [
        'taishanpi-1m/hardware',
        'taishanpi-1m/getting-started',
        'taishanpi-1m/accessories',
        'taishanpi-1m/armbian',
        'taishanpi-1m/faq',
        'taishanpi-1m/where-to-buy',
      ],
    },
    {
      type: 'category',
      label: 'TaishanPi 4M (RK3588)',
      link: {type: 'doc', id: 'taishanpi-4m/index'},
      items: [
        {
          type: 'category',
          key: '4m-getting-started',
          label: 'Getting started',
          link: {type: 'doc', id: 'taishanpi-4m/getting-started/index'},
          items: [
            'taishanpi-4m/getting-started/install-system',
            'taishanpi-4m/getting-started/boot-from-microsd',
            'taishanpi-4m/getting-started/maskrom',
            {
              type: 'category',
              key: '4m-interfaces',
              label: 'Interfaces',
              items: [
                'taishanpi-4m/getting-started/interfaces/hdmi-out',
                'taishanpi-4m/getting-started/interfaces/hdmi-in',
                'taishanpi-4m/getting-started/interfaces/displayport',
                'taishanpi-4m/getting-started/interfaces/edp',
                'taishanpi-4m/getting-started/interfaces/mipi-dsi',
                'taishanpi-4m/getting-started/interfaces/camera',
                'taishanpi-4m/getting-started/interfaces/audio',
                'taishanpi-4m/getting-started/interfaces/ethernet',
                'taishanpi-4m/getting-started/interfaces/wifi-bluetooth',
                'taishanpi-4m/getting-started/interfaces/4g',
                'taishanpi-4m/getting-started/interfaces/nvme',
                'taishanpi-4m/getting-started/interfaces/msata',
                'taishanpi-4m/getting-started/interfaces/usb',
                'taishanpi-4m/getting-started/interfaces/microsd',
                'taishanpi-4m/getting-started/interfaces/rtc',
                'taishanpi-4m/getting-started/interfaces/infrared',
                'taishanpi-4m/getting-started/interfaces/adb',
                'taishanpi-4m/getting-started/interfaces/serial-console',
              ],
            },
          ],
        },
        'taishanpi-4m/armbian/index',
        {
          type: 'category',
          key: '4m-app-development',
          label: 'Application development',
          items: ['taishanpi-4m/app-development/rkllm'],
        },
        'taishanpi-4m/hardware/index',
        {
          type: 'category',
          key: '4m-low-level-dev',
          label: 'Low-level development',
          items: [
            'taishanpi-4m/low-level-dev/build-host',
            'taishanpi-4m/low-level-dev/android-sdk',
            'taishanpi-4m/low-level-dev/linux-sdk',
            'taishanpi-4m/low-level-dev/display-config',
            'taishanpi-4m/low-level-dev/device-tree-options',
          ],
        },
        'taishanpi-4m/other-systems/index',
        'taishanpi-4m/accessories',
        'taishanpi-4m/downloads',
        'taishanpi-4m/faq',
        'taishanpi-4m/where-to-buy',
      ],
    },
    {
      type: 'category',
      label: 'System usage',
      link: {
        type: 'generated-index',
        slug: '/system-usage',
        title: 'System usage',
        description:
          'Using Armbian on any TaishanPi: first login, armbian-config, networking, SSH, updates, kernels and installing to internal storage. These pages come from the Armbian documentation (GPL-3.0).',
      },
      items: [
        'system-usage/first-boot',
        'system-usage/armbian-config',
        'system-usage/networking',
        'system-usage/ssh',
        'system-usage/updating',
        'system-usage/kernels',
        'system-usage/install-to-internal-storage',
      ],
    },
    'contact',
  ],
};

export default sidebars;
