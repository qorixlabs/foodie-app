import { CreateUserParams, GetMenuParams, SignInParams } from "@/type";
import { ID, Query } from "react-native-appwrite";
import { account, appwriteConfig, avatars, databases } from "./appwrite";

export const createUser = async ({
	name,
	email,
	password,
}: CreateUserParams) => {
	try {
		const newAccount = await account.create(ID.unique(), email, password, name);

		if (!newAccount) {
			throw Error;
		}

		await signIn({ email, password });

		const avatarUrl = avatars.getInitialsURL(name);

		const newUser = await databases.createDocument(
			appwriteConfig.databaseId!,
			appwriteConfig.userCollectionId!,
			ID.unique(),
			{
				email,
				name,
				accountId: newAccount.$id,
				avatar: avatarUrl,
			},
		);

		return newUser;
	} catch (error) {
		throw new Error(error as string);
	}
};

export const signIn = async ({ email, password }: SignInParams) => {
	try {
		const session = await account.createEmailPasswordSession(email, password);

		return session;
	} catch (error) {
		throw new Error(error as string);
	}
};

export const getCurrentUser = async () => {
	try {
		const currentAccount = await account.get();

		if (!currentAccount) {
			throw Error;
		}

		const currentUser = await databases.listDocuments(
			appwriteConfig.databaseId!,
			appwriteConfig.userCollectionId!,
			[Query.equal("accountId", currentAccount.$id)],
		);

		if (!createUser) {
			throw Error;
		}

		return currentUser.documents[0];
	} catch (error) {
		throw new Error(error as string);
	}
};

export const getMenu = async ({ category, query }: GetMenuParams) => {
	try {
		const queries: string[] = [];

		if (category) {
			queries.push(Query.equal("categories", category));
		}

		if (query) {
			queries.push(Query.search("name", query));
		}

		const menus = await databases.listDocuments(
			appwriteConfig.databaseId!,
			appwriteConfig.menuCollectionId!,
			queries,
		);

		return menus.documents;
	} catch (error) {
		throw new Error(error as string);
	}
};

export const getCategories = async () => {
	try {
		const categories = await databases.listDocuments(
			appwriteConfig.databaseId!,
			appwriteConfig.categoriesCollectionId!,
		);

		return categories;
	} catch (error) {
		throw new Error(error as string);
	}
};
