export class ChartDB {
  public static activeUsers = {
    chart: {
      type: 'line',
      height: 30,
      sparkline: {
        enabled: true
      },
    },
    grid: {
      padding: {
        top: 5,
        right: 15,
        bottom: 5,
        left: 15,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2, 
    },
    series: [{
      data: [0, 0, 0, 0, 0, 0, 0]
    }],
    yaxis: {
      // min: -2,
      // max: 5
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: (seriesName) => ''
        }
      },
      marker: {
        show: false
      }
    },
    colors: ['#006233'],
  };
  public static valideTransactions = {
    chart: {
      type: 'line',
      height: 30,
      sparkline: {
        enabled: true
      },
    },
    grid: {
      padding: {
        top: 5,
        right: 15,
        bottom: 5,
        left: 15,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    series: [{
      data: [0, 0, 0, 0, 0, 0, 0]
    }],
    yaxis: {
      min: -2,
      max: 5
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: (seriesName) => ''
        }
      },
      marker: {
        show: false
      }
    },
    colors: ['#006233'],
  };
  public static valideTransactionsMontant = {
    chart: {
      type: 'line',
      height: 30,
      sparkline: {
        enabled: true
      },
    },
    grid: {
      padding: {
        top: 5,
        right: 15,
        bottom: 5,
        left: 15,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    series: [{
      data: [0, 0, 0, 0, 0, 0, 0]
    }],
    yaxis: {
      min: -2,
      max: 5
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: (seriesName) => ''
        }
      },
      marker: {
        show: false
      }
    },
    colors: ['#006233'],
  };
  public static mTransPerNbTrans = {
    chart: {
      type: 'line',
      height: 30,
      sparkline: {
        enabled: true
      },
    },
    grid: {
      padding: {
        top: 5,
        right: 15,
        bottom: 5,
        left: 15,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    series: [{
      data: [0, 0, 0, 0, 0, 0, 0]
    }],
    yaxis: {
      min: -2,
      max: 5
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: (seriesName) => ''
        }
      },
      marker: {
        show: false
      }
    },
    colors: ['#006233'],
  };
  public static TransAgree = {
    chart: {
      type: 'line',
      height: 30,
      sparkline: {
        enabled: true
      },
    },
    grid: {
      padding: {
        top: 5,
        right: 15,
        bottom: 5,
        left: 15,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    series: [{
      data: [0, 0, 0, 0, 0, 0, 0]
    }],
    yaxis: {
      min: -2,
      max: 5
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: (seriesName) => ''
        }
      },
      marker: {
        show: false
      }
    },
    colors: ['#006233'],
  };
  public static TransDemAgree = {
    chart: {
      type: 'line',
      height: 30,
      sparkline: {
        enabled: true
      },
    },
    grid: {
      padding: {
        top: 5,
        right: 15,
        bottom: 5,
        left: 15,
      }
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'straight',
      width: 2,
    },
    series: [{
      data: [0, 0, 0, 0, 0, 0, 0]
    }],
    yaxis: {
      min: -2,
      max: 5
    },
    tooltip: {
      fixed: {
        enabled: false
      },
      x: {
        show: false
      },
      y: {
        title: {
          formatter: (seriesName) => ''
        }
      },
      marker: {
        show: false
      }
    },
    colors: ['#006233'],
  };
  public static Tickets = {
    
    chart: {
      type: 'donut',
      },
      fill:{
        type: 'gradient',
      },
      plotOptions: {
        pie: {
          startAngle: -90,
          endAngle: 90,
        }
      },
      grid: {
        padding: {
          bottom: -80
        }
      },
      legend: {
        show: false,
        position: 'right',        
      },
      
       colors: ['#11c15b', '#535763', '#ffa21d', '#7759de', '#FF00FF', '#00FFFF', '#808000', '#000080', '#BC8F8F', '#800000', '#006233'],

      series: [],
      labels: ['Pack dix jour', 'Pack un mois', 'Pack deux mois', 'Pack trois mois', 'Pack quatre mois', 'Pack cinq mois', 'Pack six mois', 'Pack sept mois','Pack huit mois', 'Pack neuf mois', 'Pack illimité'],
  };
  public static dailyTransactions = {
    chart: { 
      type: 'area',
      height: 'auto', 
      toolbar: {
        show: true, 
        tools: {
          download: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
          customIcons: [] 
        }, 
      },
      
    },
    // responsive: true,
   
  //   responsive:[
      
  //     {
  //       breakpoint:1200,
  //       options:{
  //           chart:{
  //               width:1030,
  //           },
  //           legend:{
  //               position:"bottom"
  //           }
  //       }
  //   },
  //     {
  //         breakpoint:1030,
  //         options:{
  //             chart:{
  //                 width:769,
  //             },
  //             legend:{
  //                 position:"bottom"
  //             }
  //         }
  //     },
  //     {
  //       breakpoint:768,
  //         options:{
  //             chart:{
  //                 width:481,
  //             },
  //             legend:{
  //                 position:"bottom"
  //             }
  //         }
  //     },
  //     {
  //       breakpoint:480,
  //         options:{
  //             chart:{
  //                 width:320,
  //             },
  //             legend:{
  //                 position:"bottom"
  //             }
  //         }
  //     },
  // ],
    dataLabels: {
      enabled: false
    },
    series: [{
      name: 'Contribution résolu',
      data: []
    },
    {
      name: 'Contributions total ',
      data: []
    },
    ],
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    markers: {
      size: 2,
      strokeColor: ['#006233', '#ffa21d'],
      strokeWidth: 3,
    },
    colors: ['#006233', '#ffa21d'],
    xaxis: {
      type: 'datetime',
      tickAmount: 6,
    },
    grid: {
      borderColor: '#cccccc42',
      padding: {
        left: 0,
        right: 0,
        bottom: 0
      }
    },
    yaxis: {
      show: true,
      min: 0,
      labels: {
        show: true,
        align: 'left',
        offsetX: 0,
        //maxWidth: 40,
      }
    },
    tooltip: {
      shared: true,
      x: {
        format: 'dd/MM/yyyy - HH'
      },
      fixed: {
        enabled: false
      },
      y: {
        title: {
          formatter: (seriesName) => seriesName
        },
        shared: true,

      },
      marker: {
        show: false
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        // shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.0,
        stops: [0, 100]
      }
    },

  };
}
