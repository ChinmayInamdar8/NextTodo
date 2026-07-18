import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { prisma } from "../lib/prisma.js";
import { Prisma } from "../generated/prisma/client.js";
import type { UpdateCollection } from "./collection.types.js";

export async function createCollection(name: string, user_id: number) {
  try {
    const collection = await prisma.collection.create({
      data: {
        user_id: user_id,
        name: name,
      },
    });
    return collection;
  } catch (e) {
    console.log("Collection Create", e);
    throw new Error("Error while creating the collection");
  }
}

export async function updateCollection(
  collection: UpdateCollection,
  user_id: number,
) {
  try {
    const updatedCollection = await prisma.collection.update({
      where: {
        user_id: user_id,
        collection_id: collection.id,
      },
      data: {
        name: collection.name,
      },
    });
    return updatedCollection;
  } catch (e) {
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code == "p2025"
    ) {
      throw new Error(
        "Collection does not exists or you do not have access to edit it",
      );
    }
    console.log("Collection Update", e);
    throw new Error("Error while updating the collection");
  }
}

export async function deleteCollection(
  collection: UpdateCollection,
  user_id: number,
) {
  try {
    const deletedCollection = await prisma.collection.delete({
      where: {
        collection_id: collection.id,
        user_id: user_id,
      },
    });
    return deletedCollection;
  } catch (e) {
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code == "p2025"
    ) {
      throw new Error(
        "Collection does not exists or you do not have access to delete it",
      );
    }
    console.log("Collection Update", e);
    throw new Error("Error while updating the collection");
  }
}

export async function getAllCollections(
  user_id: number,
  page: number,
  size: number,
) {
  try {
    if (page && size) {
      const allCollections = await prisma.collection.findMany({
        take:size,
        skip:(page-1) * size,
        where: {
          user_id: user_id,
        },
      });
      return allCollections;
    }
    const allCollections = await prisma.collection.findMany({
      where: {
        user_id: user_id,
      },
    });
    return allCollections;
  } catch (e) {
    console.log("Collection Update", e);
    throw new Error("Error while updating the collection");
  }
}
