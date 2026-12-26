CREATE TABLE "GoogleLinkAttempt" (
    "userId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "googleId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "sessionVersion" INTEGER NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "destination" TEXT,

    CONSTRAINT "GoogleLinkAttempt_pkey" PRIMARY KEY ("userId")
);

CREATE UNIQUE INDEX "GoogleLinkAttempt_tokenHash_key" ON "GoogleLinkAttempt"("tokenHash");

ALTER TABLE "GoogleLinkAttempt" ADD CONSTRAINT "GoogleLinkAttempt_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
