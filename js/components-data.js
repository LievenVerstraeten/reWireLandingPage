/**
 * Example component listings for the Re:Wire landing page prototype.
 * These are illustrative examples only, not live items for sale.
 */
(function (global) {
  'use strict';

  const EXAMPLE_COMPONENTS = {
    'cpu-i7-8700': {
      id: 'cpu-i7-8700',
      name: 'Intel Core i7-8700 CPU',
      price: '€65',
      condition: 'Used',
      category: 'Processors (CPU)',
      image: 'assets/images/part-cpu.jpg',
      summary:
        '6-core, 12-thread desktop processor pulled from a working workstation upgrade. Ideal for reviving LGA1151 systems without replacing the entire motherboard.',
      specs: [
        { label: 'Socket', value: 'LGA 1151 (300 Series)' },
        { label: 'Cores / Threads', value: '6 Cores / 12 Threads' },
        { label: 'Base / Boost Clock', value: '3.20 GHz / 4.60 GHz' },
        { label: 'TDP', value: '65 W' }
      ],
      guideHint: 'Compatible with Intel 300-series chipsets. Thermal paste replacement recommended on install.'
    },
    'gpu-gtx-1060': {
      id: 'gpu-gtx-1060',
      name: 'NVIDIA GTX 1060 6GB',
      price: '€75',
      condition: 'Used',
      category: 'Graphics Cards (GPU)',
      image: 'assets/images/part-gpu.jpg',
      summary:
        'Dual-fan 6GB GDDR5 graphics card, tested under load and cleaned. Great affordable drop-in replacement for faulty display cards or entry-level builds.',
      specs: [
        { label: 'Memory', value: '6 GB GDDR5 (192-bit)' },
        { label: 'Interface', value: 'PCIe 3.0 x16' },
        { label: 'Power Connector', value: '1x 6-pin PCIe' },
        { label: 'Outputs', value: 'DisplayPort, HDMI, DVI-D' }
      ],
      guideHint: 'Requires at least a 400W power supply with a single 6-pin PCIe power cable.'
    },
    'ssd-970-evo': {
      id: 'ssd-970-evo',
      name: 'Samsung 970 EVO 500GB SSD',
      price: '€30',
      condition: 'Used',
      category: 'Storage (NVMe SSD)',
      image: 'assets/images/part-ssd.jpg',
      summary:
        'M.2 2280 NVMe solid state drive with verified S.M.A.R.T. health status. A fast, low-cost upgrade to bring older laptops and desktops back up to speed.',
      specs: [
        { label: 'Form Factor', value: 'M.2 2280' },
        { label: 'Interface', value: 'PCIe Gen 3.0 x4 NVMe' },
        { label: 'Capacity', value: '500 GB' },
        { label: 'Reported Health', value: '94% remaining life (sample)' }
      ],
      guideHint: 'Verify your motherboard or laptop slot supports NVMe (M-key) rather than SATA-only M.2.'
    },
    'ram-vengeance-16gb': {
      id: 'ram-vengeance-16gb',
      name: 'Corsair Vengeance 16GB DDR4 RAM',
      price: '€25',
      condition: 'Used',
      category: 'Memory (RAM)',
      image: 'assets/images/part-ram.jpg',
      summary:
        'Matched 2x8GB DDR4 desktop memory kit with low-profile heat spreaders. Ideal for replacing faulty modules or doubling memory in older desktops.',
      specs: [
        { label: 'Configuration', value: '16 GB (2 x 8 GB)' },
        { label: 'Memory Type', value: 'DDR4 UDIMM (288-pin)' },
        { label: 'Speed', value: '3200 MHz (CL16)' },
        { label: 'Voltage', value: '1.35 V' }
      ],
      guideHint: 'Check motherboard QVL and maximum supported DDR4 frequency before installation.'
    }
  };

  global.ReWireData = {
    EXAMPLE_COMPONENTS: EXAMPLE_COMPONENTS
  };
})(window);
