'use client'

import Logo from "./Logo";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { z } from "zod";
import { CategorySchema } from "@/src/schemas";

type Category = z.infer<typeof CategorySchema>;

export default function MainNavClient({ categories }: { categories: Category[] }) {
    const { user, logout, isAdmin } = useAuth();

    return (
      <header className="px-10 py-5 bg-gray-700 flex flex-col md:flex-row justify-between ">
          <div className="flex justify-center">
            <Logo />
          </div>
  
          <nav className="flex flex-col md:flex-row gap-2 items-center mt-5 md:mt-0">
                {categories.map(category => (
                    <Link
                        key={category.id}
                        href={`/${category.id}`}
                        className="text-white hover:text-green-400 font-bold p-2"
                    >{category.name}</Link>
                ))}

                {user ? (
                  <>
                    {isAdmin && (
                      <Link
                        href={'/admin/sales'}
                        className="rounded bg-green-400 hover:bg-green-500 font-bold py-2 px-10"
                      >
                        Panel de Administración
                      </Link>
                    )}
                    <div className="flex items-center gap-4">
                      <span className="text-white font-bold">
                        Hola, {user.name}
                      </span>
                      <button
                        onClick={logout}
                        className="rounded bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6"
                      >
                        Cerrar Sesión
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      href={'/login'}
                      className="rounded bg-green-400 hover:bg-green-500 font-bold py-2 px-6"
                    >
                      Iniciar Sesión
                    </Link>
                    <Link
                      href={'/register'}
                      className="rounded bg-white hover:bg-gray-100 text-gray-700 font-bold py-2 px-6"
                    >
                      Registrarse
                    </Link>
                  </div>
                )}
          </nav>
      </header>
    )
}
