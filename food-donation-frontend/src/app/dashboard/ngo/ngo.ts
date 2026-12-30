import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api';
import Swal from 'sweetalert2';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-ngo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ngo.html',
  styleUrls: ['./ngo.css']
})
export class Ngo implements OnInit {

  // ================= MENU =================
  selectedMenu = 'available';

  // ================= DONATION DATA =================
  availableDonations: any[] = [];
  historyDonations: any[] = [];

  // ================= DASHBOARD =================
  totalAvailable = 0;
  totalQuantity = 0;
  peopleServed = 0;

  constructor(
    private api: ApiService,
    private router: Router,
      private cd: ChangeDetectorRef
  ) {}

  // ================= INIT =================
  ngOnInit(): void {
    this.loadDonations();
  }

  // ================= SWEETALERT LOADER =================
  showLoader(message: string = 'Please wait...') {
    Swal.fire({
      title: message,
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });
  }

  hideLoader() {
    Swal.close();
  }

  // ================= LOAD DONATIONS =================
  loadDonations() {

    this.showLoader('Loading Donations...');

    this.api.getDonations().subscribe({

      next: (res: any[]) => {

        this.hideLoader();

        // Pending Donations
        this.availableDonations =
          res.filter(d => d.status === 'Pending');

        // Accepted Donations
        this.historyDonations =
          res.filter(d => d.status === 'Accepted');

        this.calculateDashboard();
         this.cd.detectChanges();
      },

      error: () => {

        this.hideLoader();

        Swal.fire({
          icon: 'error',
          title: 'Failed',
          text: 'Unable to load donations'
        });
      }
    });
  }

  // ================= DASHBOARD =================
  calculateDashboard() {

    this.totalAvailable = this.availableDonations.length;

    this.totalQuantity =
      this.availableDonations.reduce(
        (sum, d) => sum + Number(d.quantity || 0),
        0
      );

    this.peopleServed = this.totalQuantity * 2;
  }

  // ================= ACCEPT DONATION =================
  acceptDonation(id: string) {

    Swal.fire({
      title: 'Accept Donation?',
      text: 'Confirm accepting this donation',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#28a745',
      confirmButtonText: 'Accept'
    }).then(result => {

      if (!result.isConfirmed) return;

      this.showLoader('Accepting Donation...');

      this.api.acceptDonation(id).subscribe({

        next: () => {

          this.hideLoader();

          Swal.fire({
            icon: 'success',
            title: 'Donation Accepted ✅',
            timer: 1500,
            showConfirmButton: false
          });

          // Reload → moves item to history automatically
          this.loadDonations();
         this.cd.detectChanges();
        },

        error: () => {

          this.hideLoader();

          Swal.fire({
            icon: 'error',
            title: 'Failed to accept donation'
          });
        }
      });
    });
  }

  // ================= LOAD ACCEPTED ONLY (OPTIONAL) =================
  loadAcceptedDonations() {

    this.showLoader('Loading Accepted Donations...');

    this.api.getAcceptedDonations().subscribe({

      next: (res) => {
        this.hideLoader();
        this.historyDonations = res;
         this.cd.detectChanges();
      },

      error: () => {

        this.hideLoader();

        Swal.fire({
          icon: 'error',
          title: 'Unable to load accepted donations'
        });
      }
    });
  }

  // ================= LOGOUT =================
  logout() {

    Swal.fire({
      title: 'Logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      confirmButtonText: 'Yes Logout'
    }).then(result => {

      if (result.isConfirmed) {
        localStorage.clear();
        this.router.navigate(['/']);
      }
    });
  }
}