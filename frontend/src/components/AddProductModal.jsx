import {
  DollarSignIcon,
  ImageIcon,
  Package2Icon,
  PlusCircleIcon,
} from "lucide-react";
import { useProductStore } from "../store/useProductStore";

function AddProductModal() {
  const { addProduct, formData, setFormData, loading } = useProductStore();

  return (
    <dialog id="add_product_modal" className="modal">
      <div className="modal-box">
        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="absolute btn btn-sm btn-circle btn-ghost right-2 top-2"
          onClick={() => document.getElementById("add_product_modal").close()}
        >
          ✕
        </button>

        <h3 className="mb-8 text-xl font-bold">Add New Product</h3>

        {/* ✅ CHỈ 1 FORM */}
        <form onSubmit={addProduct} className="space-y-6">
          <div className="grid gap-6">
            {/* PRODUCT NAME */}
            <div className="form-control">
              <label className="label">
                <span className="font-medium label-text">Product Name</span>
              </label>
              <div className="relative">
                <Package2Icon className="absolute -translate-y-1/2 left-3 top-1/2 size-5 text-base-content/50" />
                <input
                  type="text"
                  className="w-full pl-10 input input-bordered"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* PRICE */}
            <div className="form-control">
              <label className="label">
                <span className="font-medium label-text">Price</span>
              </label>
              <div className="relative">
                <DollarSignIcon className="absolute -translate-y-1/2 left-3 top-1/2 size-5 text-base-content/50" />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="w-full pl-10 input input-bordered"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>
            </div>

            {/* IMAGE */}
            <div className="form-control">
              <label className="label">
                <span className="font-medium label-text">Image URL</span>
              </label>
              <div className="relative">
                <ImageIcon className="absolute -translate-y-1/2 left-3 top-1/2 size-5 text-base-content/50" />
                <input
                  type="text"
                  className="w-full pl-10 input input-bordered"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="modal-action">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() =>
                document.getElementById("add_product_modal").close()
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary min-w-[120px]"
              disabled={
                loading || !formData.name || !formData.price || !formData.image
              }
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <PlusCircleIcon className="mr-2 size-5" />
                  Add Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* BACKDROP OK */}
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

export default AddProductModal;
