import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api';
import Swal from 'sweetalert2';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-donor',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './donor.html',
  styleUrls: ['./donor.css']
})
export class Donor implements OnInit {

  // ================= MENU =================
  selectedMenu: string = 'dashboard';

  // ================= FORM =================
  food_type: string = '';
  quantity: string = '';
  location: string = '';

  // ================= DATA =================
  donations: any[] = [];
  isLoading: boolean = false;

  // ================= DASHBOARD =================
  totalDonations = 0;
  totalQuantity = 0;
  peopleServed = 0;

  constructor(
    private api: ApiService,
    private router: Router,
      private cd: ChangeDetectorRef

  ) {

  }

  ngOnInit(): void {
        this.loadDonations();
  }

  // ================= DASHBOARD CALC =================
  calculateDashboard() {

    this.totalDonations = this.donations.length;

    this.totalQuantity = this.donations.reduce(
      (sum, d) => sum + Number(d.quantity || 0),
      0
    );

    // 1Kg ≈ feeds 2 people
    this.peopleServed = this.totalQuantity * 2;
  }

  // ================= ADD DONATION =================
  addDonation() {

    if (!this.food_type || !this.quantity || !this.location) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Fields',
        text: 'Please fill all fields'
      });
      return;
    }

    const data = {
      food_type: this.food_type,
      quantity: Number(this.quantity),
      location: this.location
    };

    // ✅ Loading popup
    Swal.fire({
      title: 'Submitting Donation...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    this.api.addDonation(data).subscribe({

      next: () => {

        Swal.close();

        Swal.fire({
          icon: 'success',
          title: 'Donation Added ✅',
          text: 'Your food donation was submitted successfully!',
          timer: 2000,
          showConfirmButton: false
        });

        // Clear form
        this.food_type = '';
        this.quantity = '';
        this.location = '';

        this.loadDonations();

        // Switch to list
        this.selectedMenu = 'list';
      },

      error: () => {

        Swal.close();

        Swal.fire({
          icon: 'error',
          title: 'Failed',
          text: 'Error adding donation. Please try again.'
        });
      }
    });
  }

  // ================= LOAD DONATIONS =================
  loadDonations() {

    this.isLoading = true;

    this.api.getDonations().subscribe({

      next: (res) => {
        this.donations = res;
        this.isLoading = false;
        this.calculateDashboard();
         this.cd.detectChanges();
      },

      error: () => {
        this.isLoading = false;

        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Unable to load donations'
        });
      }
    });
  }

  // ================= LOGOUT =================
  logout() {

    Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, Logout'
    }).then((result) => {

      if (result.isConfirmed) {

        localStorage.clear();

        Swal.fire({
          icon: 'success',
          title: 'Logged Out',
          timer: 1500,
          showConfirmButton: false
        });

        this.router.navigate(['/']);
      }
    });
  }

}