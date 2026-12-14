CREATE TABLE `CommunityPost` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `kind` VARCHAR(32) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `label` VARCHAR(191) NOT NULL DEFAULT '',
  `body` TEXT NOT NULL,
  `link` VARCHAR(1000) NOT NULL DEFAULT '',
  `image` MEDIUMTEXT NULL,
  `published` BOOLEAN NOT NULL DEFAULT false,
  `updatedAt` DATETIME(3) NOT NULL,
  INDEX `CommunityPost_published_kind_idx`(`published`, `kind`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;