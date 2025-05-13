import { Component } from '@angular/core';
import { ModuleTransactionService } from '../module-transaction.service';

@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.scss']
})
export class ModulesComponent {
  modules: any[] = [];

  constructor(private moduleService: ModuleTransactionService) {}

  ngOnInit(): void {
    this.moduleService.getModules().subscribe(data => {
      this.modules = data;
    });
  }

}
