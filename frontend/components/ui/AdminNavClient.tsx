'use client'

import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import { useAuth } from '@/contexts/AuthContext'

export default function AdminNavClient() {
  const { user, logout } = useAuth();

  return (
    <header className="px-10 py-5 bg-gray-700 flex justify-between">
        <div className="flex gap-5 text-white">
          <Logo />
        </div>

        <div className="flex gap-2 items-center">
            <Link
                href={'/admin/products'}
                className="rounded text-white font-bold p-2"
            >Productos</Link>

            <Link
                href={'/admin/sales'}
                className="rounded text-white font-bold p-2"
            >Ventas</Link>

            <Link
                href={'/1'}
                className="rounded bg-green-400 hover:bg-green-500 font-bold py-2 px-10"
            >Tienda</Link>

            {user && (
              <div className="flex items-center gap-4">
                <span className="text-white font-bold">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="rounded bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6"
                >
                  Cerrar Sesión
                </button>
              </div>
            )}
        </div>
    </header>
  )
}
