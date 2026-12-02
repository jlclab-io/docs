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
        'taishanpi-4m/hardware',
        'taishanpi-4m/accessories',
        'taishanpi-4m/armbian',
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
