import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ApiService } from '@app/services/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateService } from '@ngx-translate/core';
import { ToastService } from '@app/core/toast.service';

@Component({
  selector: 'app-erase-pdm',
  templateUrl: './erase-pdm.component.html',
  styleUrls: ['./erase-pdm.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ErasePdmComponent {
  permitToJoin: any;

  constructor(
    private modalService: NgbModal,
    private toastr: ToastService,
    private apiService: ApiService,
    private translate: TranslateService
  ) {}

  erasePdm() {
    this.apiService.getErasePDM().subscribe(() => {
      this.toastr.success(this.translate.instant('admin.erasepdm.notify'));
    });
  }

  open(content: any) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(() => {
      this.erasePdm();
    });
  }
}
