import { Component, Input, OnInit } from '@angular/core';
import { NavigationItem } from '../../../layout/admin/navigation/navigation';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import {DashAnalyticsComponent} from 'src/app/demo/dashboard/dash-analytics/dash-analytics.component'
import { async } from '@angular/core/testing';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit {
  @Input() type: string;
  static bread : BreadcrumbComponent

  public navigation: any;
  breadcrumbList: Array<any> = [];
  public navigationList: Array<any> = [];
  time: string;
  // dashAnalyticsComponent: DashAnalyticsComponent = new DashAnalyticsComponent();
  constructor(private route: Router, public nav: NavigationItem, private titleService: Title) {
    this.navigation = this.nav.get();
    this.type = 'theme2';
    this.setBreadcrumb();
    BreadcrumbComponent.bread= this

  }

  ngOnInit() {
    let routerUrl: string;
    routerUrl = this.route.url;
    BreadcrumbComponent.bread= this
    if (routerUrl && typeof routerUrl === 'string') {
      this.filterNavigation(routerUrl);
    }
    this.startTime()
  }

  setBreadcrumb() {
    let routerUrl: string;
    this.route.events.subscribe((router: any) => {
      routerUrl = router.urlAfterRedirects;
      if (routerUrl && typeof routerUrl === 'string') {
        this.breadcrumbList.length = 0;
        const activeLink = router.url;
        this.filterNavigation(activeLink);
      }
    });
  }
  async refresh(btn,img){
    btn.hidden = true;
    img.hidden = false;
    await DashAnalyticsComponent.dash.update()
    btn.hidden = false;
    img.hidden = true;
    this.startTime()

  }
  startTime() {
    const today = new Date();
    let h ="";
    let m ="";
    let s ="";

    if (today.getHours() < 10) {
      h = "0" + today.getHours();
    }else{
      h = ""+today.getHours();
    }
    if (today.getMinutes() < 10) {
      m = "0" + today.getMinutes()
    }else{
      m = "" + today.getMinutes()
    }
    if (today.getSeconds() < 10) {
      s = "0" + today.getSeconds()
    }else{
      s = "" + today.getSeconds()
    }
    
    this.time =  h + ":" + m + ":" + s;
  }
  
   checkTime(i) {
    if (i < 10) {i = "0" + i};  // add zero in front of numbers < 10
    return i;
  }
  filterNavigation(activeLink) {
    let result = [];
    let title = '';
    this.navigation.forEach((a) => {
      if (a.type === 'item' && 'url' in a && a.url === activeLink) {
        result = [
          {
            url: ('url' in a) ? a.url : false,
            title: a.title,
            breadcrumbs: ('breadcrumbs' in a) ? a.breadcrumbs : true,
            type: a.type,
            icon: a.icon,
            icon2: a.icon2,
            icon3: a.icon3,
            icon4: a.icon4,
          }
        ];
        title = a.title;
      } else {
        if (a.type === 'group' && 'children' in a) {
          a.children.forEach((b) => {
            if (b.type === 'item' && 'url' in b && b.url === activeLink) {
              result = [
                {
                  url: ('url' in b) ? b.url : false,
                  title: b.title,
                  breadcrumbs: ('breadcrumbs' in b) ? b.breadcrumbs : true,
                  type: b.type,
                  icon: b.icon,
                  icon2: b.icon2,
                  icon3: b.icon3,
                  icon4: b.icon4,

                }
              ];
              title = b.title;
            } else {
              if (b.type === 'collapse' && 'children' in b) {
                b.children.forEach((c) => {
                  if (c.type === 'item' && 'url' in c && c.url === activeLink) {
                    result = [
                      {
                        url: ('url' in b) ? b.url : false,
                        title: b.title,
                        breadcrumbs: ('breadcrumbs' in b) ? b.breadcrumbs : true,
                        type: b.type,
                        icon: b.icon,
                        icon2: b.icon2,
                        icon3: b.icon3,
                        icon4: b.icon4,

                      },
                      {
                        url: ('url' in c) ? c.url : false,
                        title: c.title,
                        breadcrumbs: ('breadcrumbs' in c) ? c.breadcrumbs : true,
                        type: c.type,
                        icon: c.icon,
                        icon2: c.icon2,
                        icon3: c.icon3,
                        icon4: c.icon4,

                      }
                    ];
                    title = c.title;
                  } else {
                    if (c.type === 'collapse' && 'children' in c) {
                      c.children.forEach((d) => {
                        if (d.type === 'item' && 'url' in d && d.url === activeLink) {
                          result = [
                            {
                              url: ('url' in b) ? b.url : false,
                              title: b.title,
                              breadcrumbs: ('breadcrumbs' in b) ? b.breadcrumbs : true,
                              type: b.type,
                              icon: b.icon,
                              icon2: b.icon2,
                              icon3: b.icon3,
                              icon4: b.icon4,

                            },
                            {
                              url: ('url' in c) ? c.url : false,
                              title: c.title,
                              breadcrumbs: ('breadcrumbs' in c) ? c.breadcrumbs : true,
                              type: c.type,
                              icon: c.icon,
                              icon2: c.icon2,
                              icon3: c.icon3,
                              icon4: c.icon4,

                            },
                            {
                              url: ('url' in d) ? d.url : false,
                              title: d.title,
                              breadcrumbs: ('breadcrumbs' in c) ? d.breadcrumbs : true,
                              type: d.type,
                              icon: d.icon,
                              icon2: d.icon2,
                              icon3: d.icon3,
                              icon4: d.icon4,
                            }
                          ];
                          title = d.title;
                        }
                      });
                    }
                  }
                });
              }
            }
          });
        }
      }
    });
    this.navigationList = result;
    this.titleService.setTitle(title);
  }

}
