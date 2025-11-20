import Swal from "sweetalert2";

class HomePresenter {
  constructor({ view, authModel }) {
    this._view = view;
    this._authModel = authModel;
  }

  logout() {
    Swal.fire({
      title: "Konfirmasi Keluar",
      text: "Apakah Anda yakin ingin mengakhiri sesi?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        this._authModel.getLogout();
      }
    });
  }
}

export default HomePresenter;
